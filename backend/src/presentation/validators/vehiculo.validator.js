const { z } = require('zod');

const vehiculoCreateSchema = z.object({
  body: z.object({
    agencia_id: z.string().optional(),
    propietario_id: z.string().optional(),
    tipo_vehiculo_id: z.string().optional(),
    placa: z.string().min(1).max(10),
    numero_interno: z.string().max(30).optional(),
    marca: z.string().max(100).optional(),
    linea: z.string().max(100).optional(),
    modelo: z.union([z.string(), z.number()]).optional(),
    color: z.string().max(50).optional(),
    capacidad_carga_kg: z.union([z.string(), z.number()]).optional(),
    capacidad_volumen_m3: z.union([z.string(), z.number()]).optional(),
    numero_ejes: z.union([z.string(), z.number()]).optional(),
    numero_pasajeros: z.union([z.string(), z.number()]).optional(),
    soat_vigencia: z.string().optional(),
    rtm_vigencia: z.string().optional(),
    seguro_contractual: z.string().max(50).optional(),
    seguro_contractual_vigencia: z.string().optional(),
    seguro_extracontractual: z.string().max(50).optional(),
    seguro_extracontractual_vigencia: z.string().optional(),
    observaciones: z.string().optional(),
  }),
});

const vehiculoUpdateSchema = z.object({
  body: z.object({
    tipo_vehiculo_id: z.string().optional(),
    placa: z.string().max(10).optional(),
    numero_interno: z.string().max(30).optional(),
    marca: z.string().max(100).optional(),
    linea: z.string().max(100).optional(),
    modelo: z.union([z.string(), z.number()]).optional(),
    color: z.string().max(50).optional(),
    capacidad_carga_kg: z.union([z.string(), z.number()]).optional(),
    capacidad_volumen_m3: z.union([z.string(), z.number()]).optional(),
    numero_ejes: z.union([z.string(), z.number()]).optional(),
    numero_pasajeros: z.union([z.string(), z.number()]).optional(),
    soat_vigencia: z.string().optional(),
    rtm_vigencia: z.string().optional(),
    seguro_contractual: z.string().max(50).optional(),
    seguro_contractual_vigencia: z.string().optional(),
    seguro_extracontractual: z.string().max(50).optional(),
    seguro_extracontractual_vigencia: z.string().optional(),
    observaciones: z.string().optional(),
    activo: z.boolean().optional(),
  }),
});

module.exports = { vehiculoCreateSchema, vehiculoUpdateSchema };
