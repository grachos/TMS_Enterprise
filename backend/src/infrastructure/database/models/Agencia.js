module.exports = (sequelize, DataTypes) => {
  const Agencia = sequelize.define('Agencia', {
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
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    nit: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
    },
    direccion: DataTypes.STRING(300),
    ciudad: DataTypes.STRING(100),
    departamento: DataTypes.STRING(100),
    telefono: DataTypes.STRING(50),
    email: DataTypes.STRING(200),
    logo_url: DataTypes.TEXT,
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'agencias',
    timestamps: true,
    paranoid: true,
    underscored: true,
  });

  return Agencia;
};
