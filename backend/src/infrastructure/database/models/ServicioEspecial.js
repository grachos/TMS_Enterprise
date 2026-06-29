module.exports = (sequelize, DataTypes) => {
  const ServicioEspecial = sequelize.define('ServicioEspecial', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    agencia_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    remesa_id: DataTypes.CHAR(36),
    manifiesto_id: DataTypes.CHAR(36),
    codigo: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },
    nombre: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    descripcion: DataTypes.TEXT,
    valor: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
    },
    estado: {
      type: DataTypes.ENUM('activo', 'facturado', 'anulado'),
      defaultValue: 'activo',
    },
  }, {
    tableName: 'servicios_especiales',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['remesa_id'] },
      { fields: ['manifiesto_id'] },
    ],
  });

  return ServicioEspecial;
};
