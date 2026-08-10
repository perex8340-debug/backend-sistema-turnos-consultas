const { z } = require('zod');

const objectIdSchema = z
  .string({ required_error: 'El id es obligatorio' })
  .regex(/^[0-9a-fA-F]{24}$/, 'Id inválido');

const createBookingSchema = z.object({
  user: z.string({ required_error: 'El usuario es obligatorio' }).min(1, 'El usuario no puede estar vacío'),
  email: z.string().email('Email inválido').optional(),
  date: z.string({ required_error: 'La fecha es obligatoria' }).min(1, 'La fecha no puede estar vacía'),
  time: z.string({ required_error: 'La hora es obligatoria' }).min(1, 'La hora no puede estar vacía'),
});

const addServiceParamsSchema = z.object({
  bid: objectIdSchema,
  sid: objectIdSchema,
});

module.exports = { createBookingSchema, addServiceParamsSchema };
