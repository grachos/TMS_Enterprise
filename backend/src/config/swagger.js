const swaggerJsdoc = require('swagger-jsdoc');

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'TMS Enterprise - API REST',
    version: '1.0.0',
    description: `API del Sistema de Gestión de Transporte (TMS) Enterprise.
    
Sistema completo para la gestión de operaciones de transporte de carga, incluyendo:
- Gestión de remesas y manifiestos
- Consolidación de carga
- Control de tráfico en tiempo real
- Facturación y liquidación
- Integración con MinTransporte
- Portal Cliente y Portal Conductor
- Auditoría completa de operaciones`,
    contact: {
      name: 'Soporte TMS Enterprise',
      email: 'soporte@tmsenterprise.com',
    },
  },
  servers: [
    {
      url: 'http://localhost:3000/api/v1',
      description: 'Desarrollo',
    },
    {
      url: 'https://api.tmsenterprise.com/api/v1',
      description: 'Producción',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Ingrese el token JWT obtenido en el login',
      },
    },
    schemas: {
      Error: {
        type: 'object',
        properties: {
          error: { type: 'boolean', example: true },
          message: { type: 'string', example: 'Error description' },
          code: { type: 'string', example: 'VALIDATION_ERROR' },
          details: { type: 'object' },
        },
      },
      Pagination: {
        type: 'object',
        properties: {
          total: { type: 'integer', example: 150 },
          page: { type: 'integer', example: 1 },
          limit: { type: 'integer', example: 20 },
          totalPages: { type: 'integer', example: 8 },
          hasNextPage: { type: 'boolean', example: true },
          hasPrevPage: { type: 'boolean', example: false },
        },
      },
      LoginRequest: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email', example: 'admin@tms.com' },
          password: { type: 'string', format: 'password', example: 'password123' },
        },
      },
      LoginResponse: {
        type: 'object',
        properties: {
          error: { type: 'boolean', example: false },
          data: {
            type: 'object',
            properties: {
              accessToken: { type: 'string' },
              refreshToken: { type: 'string' },
              user: {
                type: 'object',
                properties: {
                  id: { type: 'string', format: 'uuid' },
                  email: { type: 'string' },
                  nombre: { type: 'string' },
                  apellido: { type: 'string' },
                  role: { type: 'string' },
                  permissions: { type: 'array', items: { type: 'string' } },
                },
              },
            },
          },
        },
      },
      Remesa: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          consecutivo: { type: 'string', example: 'REM-2026-000001' },
          estado: {
            type: 'string',
            enum: ['borrador', 'programado', 'asignado', 'cargando', 'en_transito', 'entregado', 'liquidado', 'anulado'],
          },
          peso_bruto_kg: { type: 'number' },
          valor_declarado: { type: 'number' },
          cliente: { $ref: '#/components/schemas/ClienteResumen' },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      ClienteResumen: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          nombre: { type: 'string' },
          documento: { type: 'string' },
        },
      },
      Manifiesto: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          consecutivo: { type: 'string', example: 'MAN-2026-000001' },
          estado: {
            type: 'string',
            enum: ['borrador', 'abierto', 'cerrado', 'en_transito', 'entregado', 'anulado'],
          },
          remesas: { type: 'array', items: { $ref: '#/components/schemas/Remesa' } },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      Factura: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          consecutivo: { type: 'string', example: 'FAC-2026-000001' },
          total: { type: 'number' },
          estado: {
            type: 'string',
            enum: ['pendiente', 'emitida', 'pagada', 'anulada', 'vencida'],
          },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      Auditoria: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          usuario: { type: 'string' },
          accion: { type: 'string' },
          tabla_afectada: { type: 'string' },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      UsuarioCreate: {
        type: 'object',
        required: ['email', 'password', 'nombre', 'apellido', 'rol_id'],
        properties: {
          email: { type: 'string', format: 'email' },
          password: { type: 'string', minLength: 8 },
          nombre: { type: 'string', minLength: 2 },
          apellido: { type: 'string', minLength: 2 },
          rol_id: { type: 'string', format: 'uuid' },
          agencia_id: { type: 'string', format: 'uuid' },
        },
      },
      Cliente: {
        type: 'object',
        required: ['nombre', 'tipo_documento', 'documento'],
        properties: {
          nombre: { type: 'string' },
          tipo_documento: { type: 'string', enum: ['NIT', 'CC', 'CE'] },
          documento: { type: 'string' },
          email: { type: 'string', format: 'email' },
          telefono: { type: 'string' },
          direccion: { type: 'string' },
          ciudad_id: { type: 'string', format: 'uuid' },
        },
      },
      Conductor: {
        type: 'object',
        required: ['nombre', 'documento', 'licencia'],
        properties: {
          nombre: { type: 'string' },
          documento: { type: 'string' },
          licencia: { type: 'string' },
          categoria_licencia: { type: 'string' },
          fecha_vencimiento_licencia: { type: 'string', format: 'date' },
          telefono: { type: 'string' },
          email: { type: 'string', format: 'email' },
        },
      },
      Vehiculo: {
        type: 'object',
        required: ['placa', 'marca', 'capacidad_kg', 'tipo_vehiculo'],
        properties: {
          placa: { type: 'string', example: 'ABC-123' },
          marca: { type: 'string' },
          linea: { type: 'string' },
          modelo: { type: 'integer' },
          capacidad_kg: { type: 'number' },
          tipo_vehiculo: { type: 'string', enum: ['camion', 'tractomula', 'camioneta', 'furgon', 'cisterna'] },
        },
      },
    },
  },
  paths: {},
};

// ==============================
// AUTH ENDPOINTS
// ==============================
swaggerDefinition.paths['/auth/login'] = {
  post: {
    tags: ['Autenticación'],
    summary: 'Iniciar sesión',
    description: 'Autentica un usuario y devuelve tokens JWT',
    requestBody: {
      required: true,
      content: {
        'application/json': {
          schema: { $ref: '#/components/schemas/LoginRequest' },
        },
      },
    },
    responses: {
      200: {
        description: 'Login exitoso',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/LoginResponse' },
          },
        },
      },
      401: {
        description: 'Credenciales inválidas',
        content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
      },
      429: { description: 'Demasiados intentos de login' },
    },
  },
};

swaggerDefinition.paths['/auth/refresh'] = {
  post: {
    tags: ['Autenticación'],
    summary: 'Refrescar token',
    description: 'Obtiene un nuevo access token usando el refresh token',
    requestBody: {
      required: true,
      content: {
        'application/json': {
          schema: {
            type: 'object',
            properties: {
              refreshToken: { type: 'string' },
            },
          },
        },
      },
    },
    responses: {
      200: { description: 'Token refrescado exitosamente' },
      401: { description: 'Refresh token inválido o expirado' },
    },
  },
};

swaggerDefinition.paths['/auth/me'] = {
  get: {
    tags: ['Autenticación'],
    summary: 'Obtener usuario actual',
    description: 'Devuelve los datos del usuario autenticado',
    security: [{ bearerAuth: [] }],
    responses: {
      200: { description: 'Datos del usuario actual' },
      401: { description: 'No autenticado' },
    },
  },
};

swaggerDefinition.paths['/auth/change-password'] = {
  post: {
    tags: ['Autenticación'],
    summary: 'Cambiar contraseña',
    security: [{ bearerAuth: [] }],
    requestBody: {
      required: true,
      content: {
        'application/json': {
          schema: {
            type: 'object',
            required: ['currentPassword', 'newPassword'],
            properties: {
              currentPassword: { type: 'string', format: 'password' },
              newPassword: { type: 'string', format: 'password', minLength: 8 },
            },
          },
        },
      },
    },
    responses: {
      200: { description: 'Contraseña cambiada exitosamente' },
      400: { description: 'Contraseña actual incorrecta' },
    },
  },
};

// ==============================
// REMESAS ENDPOINTS
// ==============================
swaggerDefinition.paths['/remesas'] = {
  get: {
    tags: ['Remesas'],
    summary: 'Listar remesas',
    description: 'Obtiene lista paginada de remesas con filtros',
    security: [{ bearerAuth: [] }],
    parameters: [
      { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
      { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
      { name: 'estado', in: 'query', schema: { type: 'string' }, description: 'Filtrar por estado' },
      { name: 'cliente_id', in: 'query', schema: { type: 'string', format: 'uuid' } },
      { name: 'fecha_desde', in: 'query', schema: { type: 'string', format: 'date' } },
      { name: 'fecha_hasta', in: 'query', schema: { type: 'string', format: 'date' } },
      { name: 'search', in: 'query', schema: { type: 'string' }, description: 'Búsqueda por consecutivo o cliente' },
      { name: 'sort', in: 'query', schema: { type: 'string', default: 'created_at' } },
      { name: 'order', in: 'query', schema: { type: 'string', enum: ['ASC', 'DESC'], default: 'DESC' } },
    ],
    responses: {
      200: {
        description: 'Lista de remesas',
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                data: { type: 'array', items: { $ref: '#/components/schemas/Remesa' } },
                meta: { $ref: '#/components/schemas/Pagination' },
              },
            },
          },
        },
      },
    },
  },
  post: {
    tags: ['Remesas'],
    summary: 'Crear remesa',
    description: 'Crea una nueva remesa en estado borrador',
    security: [{ bearerAuth: [] }],
    requestBody: {
      required: true,
      content: {
        'application/json': {
          schema: {
            type: 'object',
            required: ['cliente_id', 'ciudad_origen_id', 'ciudad_destino_id'],
            properties: {
              cliente_id: { type: 'string', format: 'uuid' },
              ciudad_origen_id: { type: 'string', format: 'uuid' },
              ciudad_destino_id: { type: 'string', format: 'uuid' },
              remitente_nombre: { type: 'string' },
              destinatario_nombre: { type: 'string' },
              peso_bruto_kg: { type: 'number' },
              valor_declarado: { type: 'number' },
              observaciones: { type: 'string' },
              vehiculo_id: { type: 'string', format: 'uuid' },
              conductor_id: { type: 'string', format: 'uuid' },
              remisiones: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    cantidad: { type: 'integer' },
                    mercancia_descripcion: { type: 'string' },
                    peso_bruto_kg: { type: 'number' },
                    tipo_empaque: { type: 'string' },
                  },
                },
              },
            },
          },
        },
      },
    },
    responses: {
      201: { description: 'Remesa creada exitosamente' },
      400: { description: 'Error de validación' },
    },
  },
};

swaggerDefinition.paths['/remesas/{id}'] = {
  get: {
    tags: ['Remesas'],
    summary: 'Obtener remesa por ID',
    security: [{ bearerAuth: [] }],
    parameters: [
      { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
    ],
    responses: {
      200: { description: 'Remesa encontrada' },
      404: { description: 'Remesa no encontrada' },
    },
  },
  put: {
    tags: ['Remesas'],
    summary: 'Actualizar remesa',
    security: [{ bearerAuth: [] }],
    parameters: [
      { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
    ],
    requestBody: {
      content: {
        'application/json': {
          schema: {
            type: 'object',
            properties: {
              peso_bruto_kg: { type: 'number' },
              valor_declarado: { type: 'number' },
              observaciones: { type: 'string' },
              vehiculo_id: { type: 'string', format: 'uuid' },
              conductor_id: { type: 'string', format: 'uuid' },
            },
          },
        },
      },
    },
    responses: {
      200: { description: 'Remesa actualizada' },
    },
  },
  delete: {
    tags: ['Remesas'],
    summary: 'Anular remesa (soft delete)',
    security: [{ bearerAuth: [] }],
    parameters: [
      { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
    ],
    responses: {
      200: { description: 'Remesa anulada' },
    },
  },
};

swaggerDefinition.paths['/remesas/{id}/estado'] = {
  patch: {
    tags: ['Remesas'],
    summary: 'Cambiar estado de remesa',
    description: 'Transiciona la remesa al siguiente estado según la máquina de estados',
    security: [{ bearerAuth: [] }],
    parameters: [
      { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
    ],
    requestBody: {
      required: true,
      content: {
        'application/json': {
          schema: {
            type: 'object',
            required: ['estado'],
            properties: {
              estado: {
                type: 'string',
                enum: ['programado', 'asignado', 'cargando', 'en_transito', 'entregado', 'liquidado', 'anulado'],
              },
              observacion: { type: 'string' },
            },
          },
        },
      },
    },
    responses: {
      200: { description: 'Estado actualizado' },
      400: { description: 'Transición no válida' },
    },
  },
};

// ==============================
// MANIFIESTOS ENDPOINTS
// ==============================
swaggerDefinition.paths['/manifiestos'] = {
  get: {
    tags: ['Manifiestos'],
    summary: 'Listar manifiestos',
    security: [{ bearerAuth: [] }],
    parameters: [
      { name: 'page', in: 'query', schema: { type: 'integer' } },
      { name: 'estado', in: 'query', schema: { type: 'string' } },
      { name: 'fecha_desde', in: 'query', schema: { type: 'string', format: 'date' } },
      { name: 'fecha_hasta', in: 'query', schema: { type: 'string', format: 'date' } },
    ],
    responses: { 200: { description: 'Lista paginada de manifiestos' } },
  },
  post: {
    tags: ['Manifiestos'],
    summary: 'Crear manifiesto',
    description: 'Crea un nuevo manifiesto agrupando remesas. Valida capacidad del vehículo y rutas compatibles.',
    security: [{ bearerAuth: [] }],
    requestBody: {
      required: true,
      content: {
        'application/json': {
          schema: {
            type: 'object',
            required: ['remesa_ids', 'vehiculo_id', 'conductor_id', 'ruta_id'],
            properties: {
              remesa_ids: { type: 'array', items: { type: 'string', format: 'uuid' }, minItems: 1 },
              vehiculo_id: { type: 'string', format: 'uuid' },
              conductor_id: { type: 'string', format: 'uuid' },
              ruta_id: { type: 'string', format: 'uuid' },
              fecha_salida_estimada: { type: 'string', format: 'date-time' },
              observaciones: { type: 'string' },
            },
          },
        },
      },
    },
    responses: { 201: { description: 'Manifiesto creado' } },
  },
};

swaggerDefinition.paths['/manifiestos/{id}'] = {
  get: {
    tags: ['Manifiestos'],
    summary: 'Obtener manifiesto por ID',
    security: [{ bearerAuth: [] }],
    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }],
    responses: { 200: { description: 'Manifiesto encontrado' } },
  },
};

swaggerDefinition.paths['/manifiestos/{id}/xml'] = {
  get: {
    tags: ['Manifiestos'],
    summary: 'Generar XML MinTransporte',
    description: 'Genera el archivo XML del manifiesto según normativa MinTransporte',
    security: [{ bearerAuth: [] }],
    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }],
    responses: {
      200: { description: 'XML generado exitosamente', content: { 'application/xml': { schema: { type: 'string' } } } },
    },
  },
};

swaggerDefinition.paths['/manifiestos/{id}/consolidar'] = {
  post: {
    tags: ['Manifiestos'],
    summary: 'Consolidar remesas en manifiesto',
    description: 'Agrega remesas adicionales a un manifiesto existente en estado borrador o abierto',
    security: [{ bearerAuth: [] }],
    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }],
    requestBody: {
      required: true,
      content: {
        'application/json': {
          schema: {
            type: 'object',
            required: ['remesa_ids'],
            properties: {
              remesa_ids: { type: 'array', items: { type: 'string', format: 'uuid' } },
            },
          },
        },
      },
    },
    responses: { 200: { description: 'Remesas consolidadas' } },
  },
};

// ==============================
// LIQUIDACIONES ENDPOINTS
// ==============================
swaggerDefinition.paths['/liquidaciones'] = {
  get: {
    tags: ['Liquidaciones'],
    summary: 'Listar liquidaciones',
    security: [{ bearerAuth: [] }],
    parameters: [
      { name: 'page', in: 'query', schema: { type: 'integer' } },
      { name: 'remesa_id', in: 'query', schema: { type: 'string', format: 'uuid' } },
    ],
    responses: { 200: { description: 'Lista de liquidaciones' } },
  },
  post: {
    tags: ['Liquidaciones'],
    summary: 'Liquidar remesa',
    description: 'Calcula y registra la liquidación final de una remesa basada en el cumplido',
    security: [{ bearerAuth: [] }],
    requestBody: {
      required: true,
      content: {
        'application/json': {
          schema: {
            type: 'object',
            required: ['remesa_id'],
            properties: {
              remesa_id: { type: 'string', format: 'uuid' },
              flete_base: { type: 'number' },
              descuentos: { type: 'number' },
              retenciones: { type: 'number' },
              anticipos: { type: 'number' },
              observaciones: { type: 'string' },
            },
          },
        },
      },
    },
    responses: { 201: { description: 'Liquidación creada' } },
  },
};

// ==============================
// CLIENTES ENDPOINTS
// ==============================
swaggerDefinition.paths['/clientes'] = {
  get: {
    tags: ['Clientes'],
    summary: 'Listar clientes',
    security: [{ bearerAuth: [] }],
    parameters: [
      { name: 'page', in: 'query', schema: { type: 'integer' } },
      { name: 'search', in: 'query', schema: { type: 'string' } },
      { name: 'activo', in: 'query', schema: { type: 'boolean' } },
    ],
    responses: { 200: { description: 'Lista de clientes' } },
  },
  post: {
    tags: ['Clientes'],
    summary: 'Crear cliente',
    security: [{ bearerAuth: [] }],
    requestBody: {
      required: true,
      content: { 'application/json': { schema: { $ref: '#/components/schemas/Cliente' } } },
    },
    responses: { 201: { description: 'Cliente creado' } },
  },
};

swaggerDefinition.paths['/clientes/{id}'] = {
  get: {
    tags: ['Clientes'],
    summary: 'Obtener cliente',
    security: [{ bearerAuth: [] }],
    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }],
    responses: { 200: { description: 'Cliente encontrado' } },
  },
  put: {
    tags: ['Clientes'],
    summary: 'Actualizar cliente',
    security: [{ bearerAuth: [] }],
    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }],
    responses: { 200: { description: 'Cliente actualizado' } },
  },
  delete: {
    tags: ['Clientes'],
    summary: 'Anular cliente (soft delete)',
    security: [{ bearerAuth: [] }],
    parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }],
    responses: { 200: { description: 'Cliente anulado' } },
  },
};

// ==============================
// CONDUCTORES ENDPOINTS
// ==============================
swaggerDefinition.paths['/conductores'] = {
  get: {
    tags: ['Conductores'],
    summary: 'Listar conductores',
    security: [{ bearerAuth: [] }],
    parameters: [
      { name: 'page', in: 'query', schema: { type: 'integer' } },
      { name: 'search', in: 'query', schema: { type: 'string' } },
      { name: 'activo', in: 'query', schema: { type: 'boolean' } },
      { name: 'disponible', in: 'query', schema: { type: 'boolean' } },
    ],
    responses: { 200: { description: 'Lista de conductores' } },
  },
  post: {
    tags: ['Conductores'],
    summary: 'Crear conductor',
    security: [{ bearerAuth: [] }],
    requestBody: {
      required: true,
      content: { 'application/json': { schema: { $ref: '#/components/schemas/Conductor' } } },
    },
    responses: { 201: { description: 'Conductor creado' } },
  },
};

swaggerDefinition.paths['/conductores/{id}'] = {
  get: { tags: ['Conductores'], summary: 'Obtener conductor', security: [{ bearerAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }], responses: { 200: { description: 'Conductor encontrado' } } },
  put: { tags: ['Conductores'], summary: 'Actualizar conductor', security: [{ bearerAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }], responses: { 200: { description: 'Conductor actualizado' } } },
  delete: { tags: ['Conductores'], summary: 'Anular conductor', security: [{ bearerAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }], responses: { 200: { description: 'Conductor anulado' } } },
};

// ==============================
// VEHÍCULOS ENDPOINTS
// ==============================
swaggerDefinition.paths['/vehiculos'] = {
  get: { tags: ['Vehículos'], summary: 'Listar vehículos', security: [{ bearerAuth: [] }], parameters: [{ name: 'page', in: 'query', schema: { type: 'integer' } }, { name: 'activo', in: 'query', schema: { type: 'boolean' } }, { name: 'disponible', in: 'query', schema: { type: 'boolean' } }, { name: 'search', in: 'query', schema: { type: 'string' } }], responses: { 200: { description: 'Lista de vehículos' } } },
  post: { tags: ['Vehículos'], summary: 'Crear vehículo', security: [{ bearerAuth: [] }], requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/Vehiculo' } } } }, responses: { 201: { description: 'Vehículo creado' } } },
};

swaggerDefinition.paths['/vehiculos/{id}'] = {
  get: { tags: ['Vehículos'], summary: 'Obtener vehículo', security: [{ bearerAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }], responses: { 200: { description: 'Vehículo encontrado' } } },
  put: { tags: ['Vehículos'], summary: 'Actualizar vehículo', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Vehículo actualizado' } } },
  delete: { tags: ['Vehículos'], summary: 'Anular vehículo', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Vehículo anulado' } } },
};

// ==============================
// FACTURACIÓN ENDPOINTS
// ==============================
swaggerDefinition.paths['/facturacion'] = {
  get: { tags: ['Facturación'], summary: 'Listar facturas', security: [{ bearerAuth: [] }], parameters: [{ name: 'page', in: 'query', schema: { type: 'integer' } }, { name: 'estado', in: 'query', schema: { type: 'string', enum: ['pendiente', 'emitida', 'pagada', 'anulada', 'vencida'] } }, { name: 'cliente_id', in: 'query', schema: { type: 'string', format: 'uuid' } }, { name: 'fecha_desde', in: 'query', schema: { type: 'string', format: 'date' } }, { name: 'fecha_hasta', in: 'query', schema: { type: 'string', format: 'date' } }], responses: { 200: { description: 'Lista de facturas' } } },
};

swaggerDefinition.paths['/facturacion/kpis'] = {
  get: { tags: ['Facturación'], summary: 'Obtener KPIs de facturación', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Indicadores de facturación' } } },
};

swaggerDefinition.paths['/facturacion/{id}'] = {
  get: { tags: ['Facturación'], summary: 'Obtener factura', security: [{ bearerAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }], responses: { 200: { description: 'Factura encontrada' } } },
};

// ==============================
// USUARIOS ENDPOINTS
// ==============================
swaggerDefinition.paths['/usuarios'] = {
  get: { tags: ['Usuarios'], summary: 'Listar usuarios', security: [{ bearerAuth: [] }], parameters: [{ name: 'page', in: 'query', schema: { type: 'integer' } }, { name: 'search', in: 'query', schema: { type: 'string' } }, { name: 'rol_id', in: 'query', schema: { type: 'string', format: 'uuid' } }], responses: { 200: { description: 'Lista de usuarios' } } },
  post: { tags: ['Usuarios'], summary: 'Crear usuario', security: [{ bearerAuth: [] }], requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/UsuarioCreate' } } } }, responses: { 201: { description: 'Usuario creado' } } },
};

swaggerDefinition.paths['/usuarios/{id}'] = {
  get: { tags: ['Usuarios'], summary: 'Obtener usuario', security: [{ bearerAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }], responses: { 200: { description: 'Usuario encontrado' } } },
  put: { tags: ['Usuarios'], summary: 'Actualizar usuario', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Usuario actualizado' } } },
  delete: { tags: ['Usuarios'], summary: 'Desactivar usuario', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Usuario desactivado' } } },
};

// ==============================
// CONTROL DE TRÁFICO ENDPOINTS
// ==============================
swaggerDefinition.paths['/control-trafico'] = {
  get: { tags: ['Control de Tráfico'], summary: 'Obtener viajes activos con ubicaciones', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Viajes activos para el mapa' } } },
};

swaggerDefinition.paths['/control-trafico/{id}/ubicacion'] = {
  post: { tags: ['Control de Tráfico'], summary: 'Actualizar ubicación GPS de un viaje', security: [{ bearerAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['lat', 'lng'], properties: { lat: { type: 'number' }, lng: { type: 'number' }, velocidad: { type: 'number' }, rumbo: { type: 'number' } } } } } }, responses: { 200: { description: 'Ubicación actualizada' } } },
};

// ==============================
// DASHBOARD ENDPOINTS
// ==============================
swaggerDefinition.paths['/dashboard'] = {
  get: { tags: ['Dashboard'], summary: 'Obtener indicadores del dashboard', security: [{ bearerAuth: [] }], responses: { 200: { description: 'KPIs del dashboard' } } },
};

swaggerDefinition.paths['/dashboard/graficos'] = {
  get: { tags: ['Dashboard'], summary: 'Obtener datos para gráficos', security: [{ bearerAuth: [] }], parameters: [{ name: 'periodo', in: 'query', schema: { type: 'string', enum: ['7d', '30d', '90d', '1y'], default: '30d' } }], responses: { 200: { description: 'Datos de gráficos' } } },
};

// ==============================
// INDICADORES ENDPOINTS
// ==============================
swaggerDefinition.paths['/indicadores'] = {
  get: { tags: ['Indicadores'], summary: 'Obtener indicadores de gestión', security: [{ bearerAuth: [] }], parameters: [{ name: 'fecha_desde', in: 'query', schema: { type: 'string', format: 'date' } }, { name: 'fecha_hasta', in: 'query', schema: { type: 'string', format: 'date' } }], responses: { 200: { description: 'Indicadores de gestión' } } },
};

// ==============================
// AUDITORÍA ENDPOINTS
// ==============================
swaggerDefinition.paths['/auditoria'] = {
  get: { tags: ['Auditoría'], summary: 'Listar registros de auditoría', security: [{ bearerAuth: [] }], parameters: [{ name: 'page', in: 'query', schema: { type: 'integer' } }, { name: 'tabla', in: 'query', schema: { type: 'string' } }, { name: 'usuario_id', in: 'query', schema: { type: 'string', format: 'uuid' } }, { name: 'fecha_desde', in: 'query', schema: { type: 'string', format: 'date' } }, { name: 'fecha_hasta', in: 'query', schema: { type: 'string', format: 'date' } }], responses: { 200: { description: 'Registros de auditoría' } } },
};

// ==============================
// CATÁLOGOS ENDPOINTS
// ==============================
swaggerDefinition.paths['/catalogos/ciudades'] = {
  get: { tags: ['Catálogos'], summary: 'Listar ciudades', parameters: [{ name: 'search', in: 'query', schema: { type: 'string' } }], responses: { 200: { description: 'Lista de ciudades' } } },
};

swaggerDefinition.paths['/catalogos/tipos-documento'] = {
  get: { tags: ['Catálogos'], summary: 'Obtener tipos de documento', responses: { 200: { description: 'Tipos de documento' } } },
};

swaggerDefinition.paths['/catalogos/roles'] = {
  get: { tags: ['Catálogos'], summary: 'Listar roles del sistema', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Roles del sistema' } } },
};

// ==============================
// PORTAL CLIENTE ENDPOINTS
// ==============================
swaggerDefinition.paths['/portal-cliente/remesas'] = {
  get: { tags: ['Portal Cliente'], summary: 'Listar remesas del cliente autenticado', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Remesas del cliente' } } },
};

swaggerDefinition.paths['/portal-cliente/facturas'] = {
  get: { tags: ['Portal Cliente'], summary: 'Listar facturas del cliente', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Facturas del cliente' } } },
};

swaggerDefinition.paths['/portal-conductor/viajes'] = {
  get: { tags: ['Portal Conductor'], summary: 'Listar viajes asignados al conductor', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Viajes del conductor' } } },
};

swaggerDefinition.paths['/portal-conductor/viajes/{id}/cumplido'] = {
  post: { tags: ['Portal Conductor'], summary: 'Subir cumplido de viaje', security: [{ bearerAuth: [] }], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }], requestBody: { required: true, content: { 'multipart/form-data': { schema: { type: 'object', properties: { archivo: { type: 'string', format: 'binary' }, observaciones: { type: 'string' } } } } } }, responses: { 200: { description: 'Cumplido registrado' } } },
};

// ==============================
// REPORTES ENDPOINTS
// ==============================
swaggerDefinition.paths['/reportes/remesas'] = {
  get: { tags: ['Reportes'], summary: 'Exportar reporte de remesas', security: [{ bearerAuth: [] }], parameters: [{ name: 'formato', in: 'query', schema: { type: 'string', enum: ['csv', 'pdf', 'excel'], default: 'csv' } }, { name: 'fecha_desde', in: 'query', schema: { type: 'string', format: 'date' } }, { name: 'fecha_hasta', in: 'query', schema: { type: 'string', format: 'date' } }], responses: { 200: { description: 'Archivo de reporte' } } },
};

swaggerDefinition.paths['/reportes/ingresos'] = {
  get: { tags: ['Reportes'], summary: 'Exportar reporte de ingresos', security: [{ bearerAuth: [] }], parameters: [{ name: 'formato', in: 'query', schema: { type: 'string', enum: ['csv', 'pdf', 'excel'], default: 'csv' } }, { name: 'fecha_desde', in: 'query', schema: { type: 'string', format: 'date' } }, { name: 'fecha_hasta', in: 'query', schema: { type: 'string', format: 'date' } }], responses: { 200: { description: 'Archivo de reporte' } } },
};

const specs = swaggerJsdoc({
  definition: swaggerDefinition,
  apis: [],
});

module.exports = { specs };
