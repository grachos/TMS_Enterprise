module.exports = (sequelize, DataTypes) => {
  const SedeCliente = sequelize.define('SedeCliente', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    cliente_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    codigo: DataTypes.STRING(30),
    nombre: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    direccion: {
      type: DataTypes.STRING(300),
      allowNull: false,
    },
    ciudad_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    telefono: DataTypes.STRING(50),
    contacto_nombre: DataTypes.STRING(200),
    contacto_telefono: DataTypes.STRING(50),
    latitud: DataTypes.DECIMAL(10, 8),
    longitud: DataTypes.DECIMAL(11, 8),
    es_principal: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'sedes_cliente',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['cliente_id'] },
      { fields: ['ciudad_id'] },
    ],
  });

  return SedeCliente;
};
