const { z } = require('zod');

const remesaCreateSchema = z.object({
  body: z.object({
    agencia_id: z.string().uuid(),
    cliente_id: z.string().uuid(),
    ciudad_origen_id: z.string().uuid(),
    ciudad_destino_id: z.string().uuid(),
    remitente_nombre: z.string().min(3),
    destinatario_nombre: z.string().min(3),
    pedido_id: z.string().uuid().optional(),
    tipo_operacion_id: z.string().uuid().optional(),
    tipo_servicio_id: z.string().uuid().optional(),
    remitente_direccion: z.string().optional(),
    remitente_telefono: z.string().optional(),
    remitente_celular: z.string().optional(),
    remitente_latitud: z.string().optional(),
    remitente_longitud: z.string().optional(),
    cita_cargue: z.string().datetime().optional(),
    destinatario_direccion: z.string().optional(),
    destinatario_telefono: z.string().optional(),
    destinatario_celular: z.string().optional(),
    destinatario_latitud: z.string().optional(),
    destinatario_longitud: z.string().optional(),
    cita_descargue: z.string().datetime().optional(),
    naturaleza_carga: z.string().optional(),
    tipo_carga_id: z.string().uuid().optional(),
    peso_bruto_kg: z.number().positive().optional(),
    peso_neto_kg: z.number().positive().optional(),
    volumen_m3: z.number().positive().optional(),
    valor_declarado: z.number().positive().optional(),
    vehiculo_id: z.string().uuid().optional(),
    conductor_id: z.string().uuid().optional(),
    observaciones: z.string().optional(),
    remisiones: z.array(z.object({
      remision_numero: z.string().optional(),
      cantidad: z.number().int().positive(),
      mercancia_descripcion: z.string().optional(),
      peso_bruto_kg: z.number().positive().optional(),
      peso_neto_kg: z.number().positive().optional(),
      volumen_m3: z.number().positive().optional(),
    })).optional(),
  }),
});

const remesaUpdateSchema = z.object({
  body: z.object({
    // All fields optional on update
    ciudad_origen_id: z.string().uuid().optional(),
    ciudad_destino_id: z.string().uuid().optional(),
    remitente_nombre: z.string().min(3).optional(),
    destinatario_nombre: z.string().min(3).optional(),
    vehiculo_id: z.string().uuid().nullable().optional(),
    conductor_id: z.string().uuid().nullable().optional(),
    peso_bruto_kg: z.number().positive().optional(),
    valor_declarado: z.number().positive().optional(),
    observaciones: z.string().optional(),
    estado: z.string().optional(),
  }),
});

const remesaEstadoSchema = z.object({
  body: z.object({
    estado: z.enum(['programado', 'asignado', 'cargando', 'en_transito', 'entregado', 'liquidado']),
  }),
});

module.exports = { remesaCreateSchema, remesaUpdateSchema, remesaEstadoSchema };
