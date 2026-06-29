module.exports = (sequelize, DataTypes) => {
  const Seguro = sequelize.define('Seguro', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    remesa_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    tomador: {
      type: DataTypes.STRING(300),
      allowNull: false,
    },
    aseguradora: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    poliza_numero: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    fecha_expedicion: DataTypes.DATEONLY,
    fecha_vencimiento: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    valor_asegurado: DataTypes.DECIMAL(18, 2),
    cobertura: DataTypes.STRING(500),
    estado: {
      type: DataTypes.ENUM('activo', 'vencido', 'reclamado', 'anulado'),
      defaultValue: 'activo',
    },
  }, {
    tableName: 'seguros',
    timestamps: true,
    paranoid: false,
    underscored: true,
    indexes: [
      { fields: ['remesa_id'] },
      { fields: ['poliza_numero'] },
      { fields: ['fecha_vencimiento'] },
    ],
  });

  return Seguro;
};
