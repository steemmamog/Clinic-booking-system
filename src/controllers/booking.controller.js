const bookingService = require('../services/booking.service');

async function create(req, res, next) {
  try {
    const booking = await bookingService.createBooking(req.user, req.body);
    res.status(201).json({ booking });
  } catch (error) {
    next(error);
  }
}

async function list(req, res, next) {
  try {
    const bookings = await bookingService.listBookings(req.user);
    res.status(200).json({ bookings });
  } catch (error) {
    next(error);
  }
}

async function getOne(req, res, next) {
  try {
    const booking = await bookingService.getBooking(req.user, req.params.id);
    res.status(200).json({ booking });
  } catch (error) {
    next(error);
  }
}

async function updateStatus(req, res, next) {
  try {
    const booking = await bookingService.updateStatus(req.user, req.params.id, req.body);
    res.status(200).json({ booking });
  } catch (error) {
    next(error);
  }
}

async function cancel(req, res, next) {
  try {
    const booking = await bookingService.cancelBooking(req.user, req.params.id);
    res.status(200).json({ booking });
  } catch (error) {
    next(error);
  }
}

module.exports = { create, list, getOne, updateStatus, cancel };