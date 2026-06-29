module.exports = (sequelize, DataTypes) => {
  const ParametroSistema = sequelize.define('ParametroSistema', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    agencia_id: DataTypes.CHAR(36),
    codigo: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    nombre: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    valor: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    tipo_dato: {
      type: DataTypes.ENUM('texto', 'numero', 'booleano', 'json'),
      defaultValue: 'texto',
    },
    descripcion: DataTypes.TEXT,
  }, {
    tableName: 'parametros_sistema',
    timestamps: true,
    updatedAt: false,
    paranoid: false,
    underscored: true,
    indexes: [
      { unique: true, fields: ['agencia_id', 'codigo'] },
    ],
  });

  return ParametroSistema;
};
