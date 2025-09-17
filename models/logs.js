const { DataTypes } = require("sequelize");
const sequelize = require("../connection/db-connection");
const TABLES = require("../constant/constant");

const Log = sequelize.define(
  TABLES.Logs,
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false },
    event_id: { type: DataTypes.STRING, allowNull: false, unique: true },
    account_id: { type: DataTypes.INTEGER, allowNull: false },
    destination_id: { type: DataTypes.INTEGER, allowNull: true },
    received_timestamp: { type: DataTypes.DATE },
    processed_timestamp: { type: DataTypes.DATE },
    received_data: { type: DataTypes.TEXT('long') },
    status: { type: DataTypes.STRING },
    created_at: { type: DataTypes.DATE, allowNull: false },
    updated_at: { type: DataTypes.DATE, allowNull: false },
  },
  {
    tableName: TABLES.Logs,
    timestamps: false,
  }
);

Log.associate = (models) => {
  Log.belongsTo(models.Account, { foreignKey: "account_id" });
  models.Account.hasMany(Log, { foreignKey: "account_id" });

  Log.belongsTo(models.Destination, { foreignKey: "destination_id" });
  models.Destination.hasMany(Log, { foreignKey: "destination_id" });
};

module.exports = Log;
