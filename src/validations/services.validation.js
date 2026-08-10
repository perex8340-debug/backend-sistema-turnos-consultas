const { z } = require('zod');

const createServiceSchema = z.object({
  name: z.string({ required_error: 'El nombre es obligatorio' }).min(1, 'El nombre no puede estar vacío'),
  description: z.string().optional(),
  category: z.string().optional(),
  price: z
    .number({ invalid_type_error: 'El precio debe ser un número' })
    .positive('El precio debe ser mayor a 0'),
  duration: z
    .number({ invalid_type_error: 'La duración debe ser un número' })
    .int('La duración debe ser un número entero')
    .positive('La duración debe ser mayor a 0'),
  available: z.boolean().optional(),
});

const updateServiceSchema = createServiceSchema.partial();

module.exports = { createServiceSchema, updateServiceSchema };
