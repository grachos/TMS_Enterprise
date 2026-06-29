module.exports = (sequelize, DataTypes) => {
  const Usuario = sequelize.define('Usuario', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    agencia_id: DataTypes.CHAR(36),
    tercero_id: DataTypes.CHAR(36),
    email: {
      type: DataTypes.STRING(200),
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    apellido: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    telefono: DataTypes.STRING(50),
    rol_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    two_factor_enabled: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    two_factor_secret: DataTypes.STRING(255),
    ultimo_acceso: DataTypes.DATE,
    intentos_fallidos: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    bloqueado_hasta: DataTypes.DATE,
  }, {
    tableName: 'usuarios',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['email'] },
      { fields: ['rol_id'] },
      { fields: ['agencia_id'] },
      { fields: ['activo'] },
    ],
  });

  return Usuario;
};
