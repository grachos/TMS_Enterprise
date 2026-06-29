module.exports = (sequelize, DataTypes) => {
  const Semirremolque = sequelize.define('Semirremolque', {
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
    placa: {
      type: DataTypes.STRING(10),
      allowNull: false,
      unique: true,
    },
    tipo: DataTypes.STRING(50),
    marca: DataTypes.STRING(100),
    capacidad_carga_kg: DataTypes.DECIMAL(12, 2),
    capacidad_volumen_m3: DataTypes.DECIMAL(10, 2),
    numero_ejes: DataTypes.INTEGER,
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'semirremolques',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['placa'] },
      { fields: ['agencia_id'] },
    ],
  });

  return Semirremolque;
};
