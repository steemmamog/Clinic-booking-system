const availabilityService = require('../services/availability.service');

async function set(req, res, next) {
  try {
    const availability = await availabilityService.setAvailability(
      req.user,
      req.params.id,
      req.body.windows
    );
    res.status(200).json({ availability });
  } catch (error) {
    next(error);
  }
}

async function slots(req, res, next) {
  try {
    const result = await availabilityService.getSlots(
      req.params.id,
      req.query.date,
      req.query.serviceId
    );
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

module.exports = { set, slots };