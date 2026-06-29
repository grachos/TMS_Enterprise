module.exports = (sequelize, DataTypes) => {
  const Tercero = sequelize.define('Tercero', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    agencia_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    tipo_persona: {
      type: DataTypes.ENUM('natural', 'juridica'),
      allowNull: false,
    },
    tipo_documento_id: {
      type: DataTypes.CHAR(36),
      allowNull: true,
    },
    numero_documento: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },
    digito_verificacion: DataTypes.CHAR(1),
    nombre_completo: {
      type: DataTypes.STRING(300),
      allowNull: false,
    },
    nombre_comercial: DataTypes.STRING(300),
    direccion: DataTypes.STRING(300),
    ciudad_id: DataTypes.CHAR(36),
    telefono: DataTypes.STRING(50),
    celular: DataTypes.STRING(50),
    email: DataTypes.STRING(200),
    website: DataTypes.STRING(200),
    contacto_nombre: DataTypes.STRING(200),
    contacto_cargo: DataTypes.STRING(100),
    contacto_telefono: DataTypes.STRING(50),
    contacto_email: DataTypes.STRING(200),
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'terceros',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['tipo_documento_id', 'numero_documento'] },
      { fields: ['nombre_completo'] },
      { fields: ['agencia_id'] },
      { fields: ['email'] },
      { fields: ['activo'] },
    ],
  });

  return Tercero;
};
