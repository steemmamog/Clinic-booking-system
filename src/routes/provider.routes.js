const express = require('express');
const availabilityController = require('../controllers/availability.controller');
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');
const validate = require('../middleware/validate');
const { idParamSchema } = require('../schemas/service.schema');
const { setAvailabilitySchema, slotsQuerySchema } = require('../schemas/availability.schema');

const router = express.Router();

router.use(authenticate);

router.put(
  '/:id/availability',
  authorize('admin', 'provider'),
  validate(idParamSchema, 'params'),
  validate(setAvailabilitySchema),
  availabilityController.set
);
router.get(
  '/:id/slots',
  validate(idParamSchema, 'params'),
  validate(slotsQuerySchema, 'query'),
  availabilityController.slots
);
module.exports = router;