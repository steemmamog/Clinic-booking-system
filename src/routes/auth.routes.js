const express = require('express');
const authController = require('../controllers/auth.controller');
const validate = require('../middleware/validate');
const { registerSchema } = require('../schemas/auth.schema');

const router = express.Router();

router.post('/register', validate(registerSchema), authController.register);
router.post('/login', authController.login);

module.exports = router;