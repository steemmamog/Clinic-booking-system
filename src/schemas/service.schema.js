const { z, object } = require('zod');

const createServiceSchema = z.object({
  name: z.string().trim().min(2).max(100),
  durationMinutes: z.number().int().min(5).max(480),
  price: z.number().min(0).max(10000000),
  providerId: z.uuid().optional(),
});

const updateServiceSchema = z.object ({
    name: z.string().trim().min(2).max(100).optional(),
    durationMinutes: z.number().int().min(5).max(480).optional(),
    price: z.number().min(0).max(10000000).optional(),
})
.refine((data) => Object.keys(data).length > 0, {
    message: 'Provide Atleast one field to change'
});
const idParamSchema = z.object({
    id: z.uuid(),
});
module.exports = { createServiceSchema, updateServiceSchema, idParamSchema };