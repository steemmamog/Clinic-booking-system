const express = require('express');
const serviceController = require('../controllers/service.controller');
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');
const validate = require('../middleware/validate');
const { createServiceSchema } = require('../schemas/service.schema');
const { updateServiceSchema, idParamSchema, } = require('../schemas/service.schema');

const router = express.Router();

router.use(authenticate); 

router.get('/', serviceController.list);
router.post(
  '/',
  authorize('admin', 'provider'),
  validate(createServiceSchema),
  serviceController.create
);
router.patch(
  '/:id',
  authorize('admin', 'provider'),
  validate(idParamSchema, 'params'),
  validate(updateServiceSchema),
  serviceController.update
);
router.delete(
  '/:id',
  authorize('admin', 'provider'),
  validate(idParamSchema, 'params'),
  serviceController.remove
);
module.exports = router;