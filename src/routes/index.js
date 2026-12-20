const express = require('express');
const authRoutes = require('./auth.routes');
const serviceRoutes = require('./service.routes');
const providerRoutes = require('./provider.routes');
const bookingRoutes = require('./booking.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/services', serviceRoutes);
router.use('/providers', providerRoutes);
router.use('/bookings', bookingRoutes);
router.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));

module.exports = router;