const { Op } = require('sequelize');
const {
  Availability,
  AvailabilityException,
  Booking,
  Service,
  User,
  sequelize,
} = require('../models');
const AppError = require('../utils/AppError');
const { TIMEZONE, localToUtc, weekdayOf } = require('../utils/time');

const DEFAULT_SLOT_MINUTES = 30;

async function setAvailability(user, providerId, windows) {
  const isAdmin = user.role === 'admin';
  if (!isAdmin && user.id !== providerId) {
    throw new AppError(403, 'You can only set your own availability');
  }

  const provider = await User.findOne({ where: { id: providerId, role: 'provider' } });
  if (!provider) {
    throw new AppError(404, 'Provider not found');
  }

  return sequelize.transaction(async (t) => {
    await Availability.destroy({ where: { providerId }, transaction: t });
    await Availability.bulkCreate(
      windows.map((w) => ({ ...w, providerId })),
      { transaction: t }
    );
    return Availability.findAll({
      where: { providerId },
      order: [['dayOfWeek', 'ASC'], ['startTime', 'ASC']],
      transaction: t,
    });
  });
}

async function getSlots(providerId, date, serviceId) {
  const provider = await User.findOne({ where: { id: providerId, role: 'provider' } });
  if (!provider) {
    throw new AppError(404, 'Provider not found');
  }

  let durationMinutes = DEFAULT_SLOT_MINUTES;
  if (serviceId) {
    const service = await Service.findOne({ where: { id: serviceId, providerId } });
    if (!service) {
      throw new AppError(404, 'Service not found for this provider');
    }
    durationMinutes = service.durationMinutes;
  }
  const durationMs = durationMinutes * 60 * 1000;

  const response = (slots) => ({
    providerId,
    date,
    timezone: TIMEZONE,
    durationMinutes,
    slots,
  });

  const dayOff = await AvailabilityException.findOne({ where: { providerId, date } });
  if (dayOff) {
    return response([]);
  }

  const windows = await Availability.findAll({
    where: { providerId, dayOfWeek: weekdayOf(date) },
    order: [['startTime', 'ASC']],
  });

  const candidates = [];
  for (const w of windows) {
    let cursor = localToUtc(date, w.startTime);
    const windowEnd = localToUtc(date, w.endTime);
    while (cursor.getTime() + durationMs <= windowEnd.getTime()) {
      const end = new Date(cursor.getTime() + durationMs);
      candidates.push({ start: cursor, end });
      cursor = end;
    }
  }

  const dayStart = localToUtc(date, '00:00');
  const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);
  const bookings = await Booking.findAll({
    where: {
      providerId,
      status: { [Op.in]: ['pending', 'confirmed'] },
      startAt: { [Op.lt]: dayEnd },
      endAt: { [Op.gt]: dayStart },
    },
  });

  const now = new Date();
  const free = candidates.filter((slot) => {
    if (slot.start <= now) return false; // rule 3
    return !bookings.some((b) => slot.start < b.endAt && slot.end > b.startAt); // rule 8
  });

  return response(
    free.map((s) => ({ startAt: s.start.toISOString(), endAt: s.end.toISOString() }))
  );
}

module.exports = { setAvailability, getSlots };