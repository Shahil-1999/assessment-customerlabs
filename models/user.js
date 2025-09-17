const { DataTypes } = require("sequelize");
const sequelize = require("../connection/db-connection");
const TABLES = require("../constant/constant");

const User = sequelize.define(
  TABLES.Users,
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    created_at: { type: DataTypes.DATE, allowNull: false },
    updated_at: { type: DataTypes.DATE, allowNull: false },
  },
  {
    tableName: TABLES.Users,
    timestamps: false,
  }
);


module.exports = User;
