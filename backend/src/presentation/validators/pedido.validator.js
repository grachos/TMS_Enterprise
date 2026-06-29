const { z } = require('zod');

const pedidoCreateSchema = z.object({
  body: z.object({
    cliente_id: z.string().uuid(),
    agencia_id: z.string().uuid(),
    origen_id: z.string().uuid(),
    destino_id: z.string().uuid(),
    fecha_pedido: z.string().optional(),
    fecha_requerida: z.string().optional(),
    tipo_servicio_id: z.string().uuid().optional(),
    tipo_operacion_id: z.string().uuid().optional(),
    tipo_carga_id: z.string().uuid().optional(),
    subtotal: z.number().nonnegative().optional(),
    iva: z.number().nonnegative().optional(),
    total: z.number().nonnegative().optional(),
    notas: z.string().optional(),
    tarifas: z.array(z.object({
      tarifa_id: z.string().uuid(),
      valor_flete: z.number().positive(),
    })).optional(),
  }),
});

const pedidoUpdateSchema = z.object({
  body: z.object({
    fecha_requerida: z.string().optional(),
    destino_id: z.string().uuid().optional(),
    tipo_servicio_id: z.string().uuid().optional(),
    tipo_operacion_id: z.string().uuid().optional(),
    tipo_carga_id: z.string().uuid().optional(),
    subtotal: z.number().nonnegative().optional(),
    iva: z.number().nonnegative().optional(),
    total: z.number().nonnegative().optional(),
    notas: z.string().optional(),
  }),
});

const pedidoEstadoSchema = z.object({
  body: z.object({
    estado: z.enum(['pendiente_aprobacion', 'aprobado', 'en_ejecucion', 'completado', 'cerrado', 'anulado']),
    motivo: z.string().optional(),
  }),
});

module.exports = { pedidoCreateSchema, pedidoUpdateSchema, pedidoEstadoSchema };
