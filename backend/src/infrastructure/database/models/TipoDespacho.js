module.exports = (sequelize, DataTypes) => {
  const TipoDespacho = sequelize.define('TipoDespacho', {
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
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'tipos_despacho',
    timestamps: false,
    underscored: true,
  });

  return TipoDespacho;
};
