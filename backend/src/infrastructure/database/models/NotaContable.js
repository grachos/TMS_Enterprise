module.exports = (sequelize, DataTypes) => {
  const NotaContable = sequelize.define('NotaContable', {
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
    tipo_nota_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    factura_id: DataTypes.CHAR(36),
    cliente_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    fecha: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    concepto: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    valor: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
    },
    iva: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    total: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
    },
    estado: {
      type: DataTypes.ENUM('borrador', 'pendiente_aprobacion', 'aprobada', 'anulada'),
      defaultValue: 'borrador',
    },
    creado_por: DataTypes.CHAR(36),
    aprobado_por: DataTypes.CHAR(36),
  }, {
    tableName: 'notas_contables',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['consecutivo'] },
      { fields: ['factura_id'] },
      { fields: ['estado'] },
    ],
  });

  return NotaContable;
};
