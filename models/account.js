const { DataTypes } = require("sequelize");
const sequelize = require("../connection/db-connection");
const TABLES = require("../constant/constant");

const Account = sequelize.define(
  TABLES.Accounts,
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    account_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
    },
    account_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    app_secret_token: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    website: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    created_by: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    updated_by: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    tableName: TABLES.Accounts,
    timestamps: false,
  }
);

Account.associate = function (models) {
  Account.hasMany(models.AccountMember, { foreignKey: "account_id" });
  Account.hasMany(models.Destination, { foreignKey: "account_id" });
  Account.hasMany(models.Log, { foreignKey: "account_id" });
};

module.exports = Account;
