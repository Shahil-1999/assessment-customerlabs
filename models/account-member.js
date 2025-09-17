const { DataTypes } = require("sequelize");
const sequelize = require("../connection/db-connection");
const TABLES = require("../constant/constant");

const AccountMember = sequelize.define(
  TABLES.AccountMembers,
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false },
    account_id: { type: DataTypes.INTEGER, allowNull: false },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    role_id: { type: DataTypes.INTEGER, allowNull: false },
    created_by: { type: DataTypes.INTEGER, allowNull: true },
    updated_by: { type: DataTypes.INTEGER, allowNull: true },
    created_at: { type: DataTypes.DATE, allowNull: false },
    updated_at: { type: DataTypes.DATE, allowNull: false },
  },
  {
    tableName: TABLES.AccountMembers,
    timestamps: false,
  }
);

AccountMember.associate = (models) => {
  AccountMember.belongsTo(models.Account, { foreignKey: "account_id" });
  AccountMember.belongsTo(models.User, { foreignKey: "user_id" });
  AccountMember.belongsTo(models.Role, { foreignKey: "role_id" });

  models.Account.hasMany(AccountMember, { foreignKey: "account_id" });
  models.User.hasMany(AccountMember, { foreignKey: "user_id" });
  models.Role.hasMany(AccountMember, { foreignKey: "role_id" });
};

module.exports = AccountMember;
