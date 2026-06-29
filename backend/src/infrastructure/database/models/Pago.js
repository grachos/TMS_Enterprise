module.exports = (sequelize, DataTypes) => {
  const Pago = sequelize.define('Pago', {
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
    tercero_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    valor: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
    },
    fecha_pago: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    forma_pago_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    cuenta_bancaria_id: DataTypes.CHAR(36),
    referencia: DataTypes.STRING(100),
    concepto: DataTypes.TEXT,
    estado: {
      type: DataTypes.ENUM('pendiente', 'programado', 'pagado', 'conciliado', 'anulado'),
      defaultValue: 'pendiente',
    },
  }, {
    tableName: 'pagos',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['tercero_id'] },
      { fields: ['estado'] },
      { fields: ['fecha_pago'] },
    ],
  });

  return Pago;
};
