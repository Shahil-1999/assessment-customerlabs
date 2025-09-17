'use strict';

const TABLES = require('../constant/constant');

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable(TABLES.Logs, {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      event_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        unique: true,
      },
      account_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      destination_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      received_timestamp: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      processed_timestamp: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      received_data: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
      status: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
      }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable(TABLES.Logs);
  }
};
