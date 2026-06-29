module.exports = (sequelize, DataTypes) => {
  const Liquidacion = sequelize.define('Liquidacion', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    agencia_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    consecutivo: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },
    cumplido_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    remesa_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    manifiesto_id: DataTypes.CHAR(36),
    transportador_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    flete_base: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
    },
    servicios_especiales: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    sobrecostos: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    anticipos_descontar: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    descuentos: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    retefuente: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    reteica: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    reteiva: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    otros_descuentos: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    subtotal: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    total_pagar: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    kilometros_planificados: DataTypes.DECIMAL(10, 2),
    kilometros_reales: DataTypes.DECIMAL(10, 2),
    estado: {
      type: DataTypes.ENUM('borrador', 'pendiente_aprobacion', 'aprobada', 'pagada', 'anulada'),
      defaultValue: 'borrador',
    },
    notas: DataTypes.TEXT,
    creado_por: DataTypes.CHAR(36),
    aprobado_por: DataTypes.CHAR(36),
    fecha_aprobacion: DataTypes.DATE,
  }, {
    tableName: 'liquidaciones',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['consecutivo'] },
      { fields: ['remesa_id'] },
      { fields: ['estado'] },
      { fields: ['transportador_id'] },
    ],
  });

  return Liquidacion;
};
