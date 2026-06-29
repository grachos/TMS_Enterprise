module.exports = (sequelize, DataTypes) => {
  const Propietario = sequelize.define('Propietario', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    tercero_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
      unique: true,
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'propietarios',
    timestamps: true,
    paranoid: true,
    underscored: true,
  });

  return Propietario;
};
