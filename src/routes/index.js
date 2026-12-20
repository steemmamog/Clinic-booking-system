const express = require('express');
const authRoutes = require('./auth.routes');
const serviceRoutes = require('./service.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/services', serviceRoutes);

module.exports = router;