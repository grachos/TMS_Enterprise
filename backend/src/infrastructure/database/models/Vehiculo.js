module.exports = (sequelize, DataTypes) => {
  const Vehiculo = sequelize.define('Vehiculo', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    agencia_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    propietario_id: DataTypes.CHAR(36),
    tipo_vehiculo_id: DataTypes.CHAR(36),
    placa: {
      type: DataTypes.STRING(10),
      allowNull: false,
      unique: true,
    },
    numero_interno: DataTypes.STRING(30),
    marca: DataTypes.STRING(100),
    linea: DataTypes.STRING(100),
    modelo: DataTypes.INTEGER,
    color: DataTypes.STRING(50),
    capacidad_carga_kg: DataTypes.DECIMAL(12, 2),
    capacidad_volumen_m3: DataTypes.DECIMAL(10, 2),
    numero_ejes: DataTypes.INTEGER,
    numero_pasajeros: DataTypes.INTEGER,
    soat_vigencia: DataTypes.DATEONLY,
    rtm_vigencia: DataTypes.DATEONLY,
    seguro_contractual: DataTypes.STRING(50),
    seguro_contractual_vigencia: DataTypes.DATEONLY,
    seguro_extracontractual: DataTypes.STRING(50),
    seguro_extracontractual_vigencia: DataTypes.DATEONLY,
    observaciones: DataTypes.TEXT,
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'vehiculos',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['placa'] },
      { fields: ['agencia_id'] },
      { fields: ['tipo_vehiculo_id'] },
      { fields: ['activo'] },
    ],
  });

  return Vehiculo;
};
