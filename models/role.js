const { DataTypes } = require("sequelize");
const sequelize = require("../connection/db-connection");
const TABLES = require("../constant/constant");

const Role = sequelize.define(
  TABLES.Roles,
  {
    id: { type: DataTypes.INTEGER(11), autoIncrement: true, primaryKey: true, allowNull: false },
    role_name: { type: DataTypes.STRING, allowNull: false, unique: true },
    created_at: { type: DataTypes.DATE, allowNull: false },
    updated_at: { type: DataTypes.DATE, allowNull: false },
  },
  {
    tableName: TABLES.Roles,
    timestamps: false,
  }
);


module.exports = Role;
