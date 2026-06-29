module.exports = (sequelize, DataTypes) => {
  const Tarifa = sequelize.define('Tarifa', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    agencia_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    ciudad_origen_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    ciudad_destino_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    tipo_vehiculo_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    tipo_carga_id: DataTypes.CHAR(36),
    nombre: DataTypes.STRING(200),
    valor_flete: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
    },
    valor_km: DataTypes.DECIMAL(10, 2),
    porcentaje_anticipo: {
      type: DataTypes.DECIMAL(5, 2),
      defaultValue: 0,
    },
    valor_peajes: {
      type: DataTypes.DECIMAL(12, 2),
      defaultValue: 0,
    },
    km_estimados: DataTypes.DECIMAL(10, 2),
    vigencia_desde: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    vigencia_hasta: DataTypes.DATEONLY,
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'tarifas',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['ciudad_origen_id', 'ciudad_destino_id'] },
      { fields: ['agencia_id'] },
      { fields: ['vigencia_desde', 'vigencia_hasta'] },
      { fields: ['activo'] },
    ],
  });

  return Tarifa;
};
