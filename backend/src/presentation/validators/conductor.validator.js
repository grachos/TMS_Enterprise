const { z } = require('zod');

const conductorCreateSchema = z.object({
  body: z.object({
    tipo_documento_id: z.string().optional(),
    numero_documento: z.string().max(30).optional(),
    nombres: z.string().min(2).max(150),
    apellidos: z.string().min(2).max(150),
    fecha_nacimiento: z.string().optional(),
    telefono: z.string().max(50).optional(),
    celular: z.string().max(50).optional(),
    email: z.string().max(200).optional(),
    direccion: z.string().max(300).optional(),
    ciudad_id: z.string().optional(),
    licencia_conduccion: z.string().max(30).optional(),
    categoria_licencia: z.string().max(10).optional(),
    fecha_vencimiento_licencia: z.string().optional(),
    fecha_examen_medico: z.string().optional(),
    fecha_vencimiento_curso: z.string().optional(),
    numero_interno: z.string().max(30).optional(),
    observaciones: z.string().optional(),
  }),
});

const conductorUpdateSchema = z.object({
  body: z.object({
    nombres: z.string().min(2).max(150).optional(),
    apellidos: z.string().min(2).max(150).optional(),
    telefono: z.string().max(50).optional(),
    celular: z.string().max(50).optional(),
    email: z.string().max(200).optional(),
    direccion: z.string().max(300).optional(),
    ciudad_id: z.string().optional(),
    licencia_conduccion: z.string().max(30).optional(),
    categoria_licencia: z.string().max(10).optional(),
    fecha_vencimiento_licencia: z.string().optional(),
    fecha_examen_medico: z.string().optional(),
    fecha_vencimiento_curso: z.string().optional(),
    numero_interno: z.string().max(30).optional(),
    observaciones: z.string().optional(),
    activo: z.boolean().optional(),
  }),
});

module.exports = { conductorCreateSchema, conductorUpdateSchema };
