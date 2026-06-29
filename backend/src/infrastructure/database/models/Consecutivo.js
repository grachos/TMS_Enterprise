module.exports = (sequelize, DataTypes) => {
  const Consecutivo = sequelize.define('Consecutivo', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    agencia_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    modulo: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    prefijo: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    anio: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    ultimo_numero: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    longitud: {
      type: DataTypes.INTEGER,
      defaultValue: 6,
    },
  }, {
    tableName: 'consecutivos',
    timestamps: true,
    updatedAt: false,
    paranoid: false,
    underscored: true,
    indexes: [
      { unique: true, fields: ['agencia_id', 'modulo', 'anio'] },
    ],
  });

  return Consecutivo;
};
