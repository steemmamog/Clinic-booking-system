const { z } = require('zod');

const timeString = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Use 24-hour HH:MM, for example 09:00');

const windowSchema = z
  .object({
    dayOfWeek: z.number().int().min(0).max(6),
    startTime: timeString,
    endTime: timeString,
  })
  .refine((w) => w.startTime < w.endTime, {
    message: 'startTime must be before endTime',
    path: ['endTime'],
  });

const setAvailabilitySchema = z
  .object({
    windows: z.array(windowSchema).max(50),
  })
  .superRefine((data, ctx) => {
    const sorted = [...data.windows].sort(
      (a, b) => a.dayOfWeek - b.dayOfWeek || a.startTime.localeCompare(b.startTime)
    );
    for (let i = 1; i < sorted.length; i++) {
      const prev = sorted[i - 1];
      const cur = sorted[i];
      if (prev.dayOfWeek === cur.dayOfWeek && cur.startTime < prev.endTime) {
        ctx.addIssue({
          code: 'custom',
          message: 'Windows on the same day must not overlap',
          path: ['windows'],
        });
        return;
      }
    }
  });

const slotsQuerySchema = z.object({
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD')
    .refine((value) => new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value, {
      message: 'Not a real calendar date',
    }),
  serviceId: z.uuid().optional(),
});

module.exports = { setAvailabilitySchema, slotsQuerySchema };