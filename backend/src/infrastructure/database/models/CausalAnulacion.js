module.exports = (sequelize, DataTypes) => {
  const CausalAnulacion = sequelize.define('CausalAnulacion', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    codigo: {
      type: DataTypes.STRING(30),
      allowNull: false,
      unique: true,
    },
    nombre: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    modulo_aplicable: DataTypes.STRING(50),
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'causales_anulacion',
    timestamps: false,
    underscored: true,
  });

  return CausalAnulacion;
};
