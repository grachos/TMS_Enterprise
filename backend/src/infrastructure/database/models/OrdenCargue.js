module.exports = (sequelize, DataTypes) => {
  const OrdenCargue = sequelize.define('OrdenCargue', {
    id: {
      type: DataTypes.CHAR(36),
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    agencia_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    consecutivo: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },
    pedido_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    fecha_orden: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    fecha_programada_cargue: DataTypes.DATE,
    fecha_programada_descargue: DataTypes.DATE,
    bodega_origen: DataTypes.STRING(200),
    bodega_destino: DataTypes.STRING(200),
    notas: DataTypes.TEXT,
    estado: {
      type: DataTypes.ENUM('pendiente', 'autorizada', 'en_carga', 'cargada', 'anulada'),
      defaultValue: 'pendiente',
    },
    creado_por: DataTypes.CHAR(36),
  }, {
    tableName: 'ordenes_cargue',
    timestamps: true,
    paranoid: true,
    underscored: true,
    indexes: [
      { fields: ['consecutivo'] },
      { fields: ['pedido_id'] },
      { fields: ['estado'] },
    ],
  });

  return OrdenCargue;
};
