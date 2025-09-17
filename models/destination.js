const { DataTypes } = require("sequelize");
const sequelize = require("../connection/db-connection");
const TABLES = require("../constant/constant");

const Destination = sequelize.define(
  TABLES.Destinations,
  {
    id: { type: DataTypes.INTEGER(11), autoIncrement: true, primaryKey: true, allowNull: false },
    account_id: { type: DataTypes.INTEGER(11), allowNull: false },
    url: { type: DataTypes.STRING, allowNull: false },
    http_method: { type: DataTypes.STRING, allowNull: false },
    headers: { type: DataTypes.TEXT('long'), allowNull: false },
    created_by: { type: DataTypes.INTEGER, allowNull: true },
    updated_by: { type: DataTypes.INTEGER, allowNull: true },
    created_at: { type: DataTypes.DATE, allowNull: false },
    updated_at: { type: DataTypes.DATE, allowNull: false },
  },
  {
    tableName: TABLES.Destinations,
    timestamps: false,
  }
);

Destination.associate = (models) => {
  Destination.belongsTo(models.Account, { foreignKey: "account_id" });
  models.Account.hasMany(Destination, { foreignKey: "account_id" });

  // Destination has many Logs
  Destination.hasMany(models.Log, { foreignKey: "destination_id" });
  models.Log.belongsTo(Destination, { foreignKey: "destination_id" });
};

module.exports = Destination;
