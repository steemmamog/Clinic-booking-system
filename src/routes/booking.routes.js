const express = require('express');
const bookingController = require('../controllers/booking.controller');
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');
const validate = require('../middleware/validate');
const { idParamSchema } = require('../schemas/service.schema');
const { createBookingSchema, updateStatusSchema } = require('../schemas/booking.schema');

const router = express.Router();

router.use(authenticate);

router.post('/', authorize('customer'), validate(createBookingSchema), bookingController.create);
router.get('/', bookingController.list);
router.get('/:id', validate(idParamSchema, 'params'), bookingController.getOne);
router.patch(
  '/:id/status',
  authorize('provider', 'admin'),
  validate(idParamSchema, 'params'),
  validate(updateStatusSchema),
  bookingController.updateStatus
);
router.delete(
  '/:id',
  authorize('customer', 'admin'),
  validate(idParamSchema, 'params'),
  bookingController.cancel
);

module.exports = router;