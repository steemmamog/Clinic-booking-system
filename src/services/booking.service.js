const { Op } = require('sequelize');
const {
  sequelize,
  Booking,
  Service,
  User,
  Availability,
  AvailabilityException,
} = require('../models');
const AppError = require('../utils/AppError');
const { localToUtc, weekdayOf, utcToLocalDate } = require('../utils/time');

const BLOCKING_STATUSES = ['pending', 'confirmed'];
const CANCEL_WINDOW_MS = 2 * 60 * 60 * 1000; // rule 5

// Rule 7: which status can move to which
const TRANSITIONS = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['completed', 'cancelled'],
  cancelled: [],
  completed: [],
};

const include = [
  { model: Service, as: 'service', attributes: ['id', 'name', 'durationMinutes', 'price'] },
  { model: User, as: 'customer', attributes: ['id', 'name'] },
  { model: User, as: 'provider', attributes: ['id', 'name'] },
];

// Rule 2
async function assertInsideAvailability(providerId, startAt, endAt) {
  const date = utcToLocalDate(startAt);

  const dayOff = await AvailabilityException.findOne({ where: { providerId, date } });
  if (dayOff) {
    throw new AppError(400, 'The provider is not available on this date');
  }

  const windows = await Availability.findAll({
    where: { providerId, dayOfWeek: weekdayOf(date) },
  });
  const fits = windows.some(
    (w) => localToUtc(date, w.startTime) <= startAt && endAt <= localToUtc(date, w.endTime)
  );
  if (!fits) {
    throw new AppError(400, "The booking is outside the provider's availability");
  }
}

async function createBooking(user, { serviceId, startAt: startAtString }) {
  const startAt = new Date(startAtString);

  // Rule 3
  if (startAt <= new Date()) {
    throw new AppError(400, 'A booking cannot start in the past');
  }

  const service = await Service.findByPk(serviceId);
  if (!service) {
    throw new AppError(404, 'Service not found');
  }

  // Rule 4: the server calculates the end time
  const endAt = new Date(startAt.getTime() + service.durationMinutes * 60 * 1000);
  const providerId = service.providerId;

  await assertInsideAvailability(providerId, startAt, endAt);

  // Rule 1 plus the concurrency challenge
  return sequelize.transaction(async (t) => {
    // Lock the provider's row: a second request for this provider waits here
    // until the first transaction finishes, then sees the first booking.
    await User.findByPk(providerId, { transaction: t, lock: t.LOCK.UPDATE });

    const clash = await Booking.findOne({
      where: {
        providerId,
        status: { [Op.in]: BLOCKING_STATUSES },
        startAt: { [Op.lt]: endAt },
        endAt: { [Op.gt]: startAt },
      },
      transaction: t,
    });
    if (clash) {
      throw new AppError(409, 'This time slot is already booked');
    }

    return Booking.create(
      { customerId: user.id, providerId, serviceId, startAt, endAt, status: 'pending' },
      { transaction: t }
    );
  });
}

async function listBookings(user) {
  const where = {};
  if (user.role === 'customer') where.customerId = user.id;
  if (user.role === 'provider') where.providerId = user.id;
  // admin: no filter, sees everything

  return Booking.findAll({ where, include, order: [['startAt', 'DESC']] });
}

async function getBooking(user, id) {
  const booking = await Booking.findByPk(id, { include });
  if (!booking) {
    throw new AppError(404, 'Booking not found');
  }

  const allowed =
    user.role === 'admin' ||
    booking.customerId === user.id ||
    booking.providerId === user.id;
  if (!allowed) {
    throw new AppError(403, 'You do not have access to this booking');
  }
  return booking;
}

async function updateStatus(user, id, { status, reason }) {
  const booking = await Booking.findByPk(id);
  if (!booking) {
    throw new AppError(404, 'Booking not found');
  }

  // Rule 6
  if (user.role === 'provider' && booking.providerId !== user.id) {
    throw new AppError(403, 'You can only manage bookings assigned to you');
  }

  // Rule 7
  if (!TRANSITIONS[booking.status].includes(status)) {
    throw new AppError(409, `Cannot change status from ${booking.status} to ${status}`);
  }

  const changes = { status };
  if (status === 'confirmed') {
    changes.confirmedAt = new Date();
  }
  if (status === 'cancelled') {
    changes.cancelledAt = new Date();
    changes.cancelledBy = user.id;
    changes.cancelReason = reason || null;
  }

  await booking.update(changes);
  return booking;
}

async function cancelBooking(user, id) {
  const booking = await Booking.findByPk(id);
  if (!booking) {
    throw new AppError(404, 'Booking not found');
  }

  // Rule 5, part 1: customers can only cancel their own
  if (user.role === 'customer' && booking.customerId !== user.id) {
    throw new AppError(403, 'You can only cancel your own bookings');
  }

  // Rule 7
  if (!TRANSITIONS[booking.status].includes('cancelled')) {
    throw new AppError(409, `A ${booking.status} booking cannot be cancelled`);
  }

  // Rule 5, part 2: at least 2 hours before the start (customers only)
  if (user.role === 'customer' && booking.startAt.getTime() - Date.now() < CANCEL_WINDOW_MS) {
    throw new AppError(403, 'Bookings can only be cancelled at least 2 hours before they start');
  }

  await booking.update({
    status: 'cancelled',
    cancelledAt: new Date(),
    cancelledBy: user.id,
  });
  return booking;
}

module.exports = { createBooking, listBookings, getBooking, updateStatus, cancelBooking };