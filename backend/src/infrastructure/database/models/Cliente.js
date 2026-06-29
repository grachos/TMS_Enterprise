module.exports = (sequelize, DataTypes) => {
  const Cliente = sequelize.define('Cliente', {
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
    codigo_cliente: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },
    dias_credito: {
      type: DataTypes.INTEGER,
      defaultValue: 30,
    },
    limite_credito: {
      type: DataTypes.DECIMAL(18, 2),
      defaultValue: 0,
    },
    descuento_aplica: {
      type: DataTypes.ENUM('si', 'no'),
      defaultValue: 'no',
    },
    descuento_porcentaje: {
      type: DataTypes.DECIMAL(5, 2),
      defaultValue: 0,
    },
    periodicidad_facturacion: {
      type: DataTypes.ENUM('semanal', 'quincenal', 'mensual', 'evento'),
      defaultValue: 'mensual',
    },
    cobro_iva: {
      type: DataTypes.ENUM('si', 'no'),
      defaultValue: 'si',
    },
    autorretenedor: {
      type: DataTypes.ENUM('si', 'no'),
      defaultValue: 'no',
    },
    regimen_tributario: DataTypes.STRING(100),
    lista_precios_id: DataTypes.CHAR(36),
  }, {
    tableName: 'clientes',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['codigo_cliente'] },
      { fields: ['dias_credito'] },
    ],
  });

  return Cliente;
};
