const { BusinessError } = require('../../../src/shared/errors/AppError');

jest.mock('../../../src/infrastructure/database/models', () => {
  const mockRemesa = {
    findAndCountAll: jest.fn(),
    findByPk: jest.fn(),
    create: jest.fn(),
    count: jest.fn(),
  };

  const mockCliente = { findByPk: jest.fn() };
  const mockVehiculo = { findByPk: jest.fn() };
  const mockConductor = { findByPk: jest.fn() };

  return {
    Remesa: mockRemesa,
    RemesaRemision: { bulkCreate: jest.fn() },
    Cliente: mockCliente,
    Vehiculo: mockVehiculo,
    Conductor: mockConductor,
    sequelize: { query: jest.fn() },
  };
});

jest.mock('../../../src/shared/utils/consecutivo', () => ({
  generarConsecutivo: jest.fn().mockResolvedValue('REM-2026-000001'),
}));

const remesaService = require('../../../src/application/services/remesa.service');
const models = require('../../../src/infrastructure/database/models');

describe('RemesaService', () => {
  const userId = 'user-123';
  const agenciaId = 'agencia-123';

  const mockRemesaData = {
    agencia_id: agenciaId,
    cliente_id: 'cliente-123',
    ciudad_origen_id: 'ciudad-1',
    ciudad_destino_id: 'ciudad-2',
    remitente_nombre: 'Juan Pérez',
    destinatario_nombre: 'María Gómez',
    peso_bruto_kg: 1500,
    valor_declarado: 5000000,
    vehiculo_id: 'vehiculo-123',
    conductor_id: 'conductor-123',
    remisiones: [
      { cantidad: 10, mercancia_descripcion: 'Cajas de repuestos', peso_bruto_kg: 1500 },
    ],
  };

  const mockCreatedRemesa = {
    id: 'remesa-123',
    ...mockRemesaData,
    consecutivo: 'REM-2026-000001',
    estado: 'borrador',
    created_at: new Date(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create remesa successfully', async () => {
      models.Cliente.findByPk.mockResolvedValue({ id: 'cliente-123' });
      models.Vehiculo.findByPk.mockResolvedValue({ id: 'vehiculo-123', activo: true });
      models.Conductor.findByPk.mockResolvedValue({ id: 'conductor-123', activo: true });
      models.Remesa.create.mockResolvedValue(mockCreatedRemesa);
      models.Remesa.findByPk.mockResolvedValue(mockCreatedRemesa);

      const result = await remesaService.create(mockRemesaData, userId);

      expect(result).toBeDefined();
      expect(models.Remesa.create).toHaveBeenCalledWith(
        expect.objectContaining({
          consecutivo: 'REM-2026-000001',
          estado: 'borrador',
          creado_por: userId,
        }),
      );
    });

    it('should throw error if vehicle not active', async () => {
      models.Cliente.findByPk.mockResolvedValue({ id: 'cliente-123' });
      models.Vehiculo.findByPk.mockResolvedValue({ id: 'vehiculo-123', activo: false });

      await expect(remesaService.create(mockRemesaData, userId))
        .rejects.toThrow('El vehículo no está activo');
    });

    it('should throw error if client not found', async () => {
      models.Cliente.findByPk.mockResolvedValue(null);

      await expect(remesaService.create(mockRemesaData, userId))
        .rejects.toThrow('Cliente not found');
    });
  });

  describe('cambiarEstado', () => {
    const mockRemesa = {
      id: 'remesa-123',
      estado: 'programado',
      consecutivo: 'REM-2026-000001',
      update: jest.fn().mockResolvedValue(true),
    };

    it('should change state from programado to asignado', async () => {
      models.Remesa.findByPk.mockResolvedValue(mockRemesa);
      models.Remesa.findByPk.mockResolvedValue(mockRemesa);

      const result = await remesaService.cambiarEstado('remesa-123', 'asignado', userId);

      expect(mockRemesa.update).toHaveBeenCalledWith(
        expect.objectContaining({ estado: 'asignado' }),
      );
    });

    it('should throw error on invalid transition', async () => {
      const remesaBorrador = { ...mockRemesa, estado: 'borrador' };
      models.Remesa.findByPk.mockResolvedValue(remesaBorrador);

      await expect(remesaService.cambiarEstado('remesa-123', 'entregado', userId))
        .rejects.toThrow(BusinessError);
    });
  });

  describe('findByFilters', () => {
    it('should return paginated remesas', async () => {
      const mockRows = [mockCreatedRemesa];
      models.Remesa.findAndCountAll.mockResolvedValue({ rows: mockRows, count: 1 });

      const result = await remesaService.findByFilters({ agencia_id: agenciaId });

      expect(result.data).toHaveLength(1);
      expect(result.meta.total).toBe(1);
      expect(result.meta.page).toBe(1);
    });

    it('should filter by estado', async () => {
      models.Remesa.findAndCountAll.mockResolvedValue({ rows: [], count: 0 });

      await remesaService.findByFilters({ agencia_id: agenciaId, estado: 'en_transito' });

      expect(models.Remesa.findAndCountAll).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            estado: 'en_transito',
          }),
        }),
      );
    });
  });
});
