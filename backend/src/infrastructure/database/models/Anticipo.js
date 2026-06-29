module.exports = (sequelize, DataTypes) => {
  const Anticipo = sequelize.define('Anticipo', {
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
    manifiesto_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    transportador_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    valor_solicitado: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
    },
    valor_aprobado: DataTypes.DECIMAL(18, 2),
    porcentaje_anticipo: DataTypes.DECIMAL(5, 2),
    forma_pago_id: DataTypes.CHAR(36),
    fecha_pago: DataTypes.DATEONLY,
    estado: {
      type: DataTypes.ENUM('solicitado', 'pendiente_aprobacion', 'aprobado', 'desembolsado', 'anulado'),
      defaultValue: 'solicitado',
    },
    solicitado_por: DataTypes.CHAR(36),
    aprobado_por: DataTypes.CHAR(36),
    motivo_rechazo: DataTypes.TEXT,
  }, {
    tableName: 'anticipos',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['consecutivo'] },
      { fields: ['manifiesto_id'] },
      { fields: ['estado'] },
      { fields: ['transportador_id'] },
    ],
  });

  return Anticipo;
};
