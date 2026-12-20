const { z } = require('zod');

const createBookingSchema = z.object({
  serviceId: z.uuid(),
  startAt: z.iso.datetime(), 
});

const updateStatusSchema = z.object({
  status: z.enum(['confirmed', 'cancelled', 'completed']),
  reason: z.string().trim().max(500).optional(),
});

module.exports = { createBookingSchema, updateStatusSchema };