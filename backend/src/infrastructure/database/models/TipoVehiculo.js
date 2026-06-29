module.exports = (sequelize, DataTypes) => {
  const TipoVehiculo = sequelize.define('TipoVehiculo', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    codigo: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    capacidad_carga_kg: DataTypes.DECIMAL(12, 2),
    capacidad_volumen_m3: DataTypes.DECIMAL(10, 2),
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'tipos_vehiculo',
    timestamps: false,
    underscored: true,
  });

  return TipoVehiculo;
};
