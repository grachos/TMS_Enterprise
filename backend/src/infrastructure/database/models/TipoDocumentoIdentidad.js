module.exports = (sequelize, DataTypes) => {
  const TipoDocumentoIdentidad = sequelize.define('TipoDocumentoIdentidad', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    codigo: {
      type: DataTypes.STRING(10),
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
    tableName: 'tipos_documento_identidad',
    timestamps: false,
    underscored: true,
  });

  return TipoDocumentoIdentidad;
};
