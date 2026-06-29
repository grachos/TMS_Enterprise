module.exports = (sequelize, DataTypes) => {
  const GestionDocumental = sequelize.define('GestionDocumental', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    agencia_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    entidad_tipo: {
      type: DataTypes.ENUM('cliente', 'conductor', 'vehiculo', 'remesa', 'manifiesto', 'factura', 'cumplido', 'general'),
      allowNull: false,
    },
    entidad_id: DataTypes.CHAR(36),
    tipo_documento: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    nombre_archivo: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    archivo_url: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    tamano_bytes: DataTypes.BIGINT,
    mime_type: DataTypes.STRING(100),
    version: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
    metadatos: DataTypes.JSON,
  }, {
    tableName: 'gestion_documental',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['entidad_tipo', 'entidad_id'] },
      { fields: ['tipo_documento'] },
      { fields: ['agencia_id'] },
    ],
  });

  return GestionDocumental;
};
