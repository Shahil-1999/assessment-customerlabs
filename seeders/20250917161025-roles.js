'use strict';
const TABLES = require('../constant/constant');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
     await queryInterface.bulkInsert(TABLES.Roles, [
      {
        role_name: 'Admin',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        role_name: 'Normal User',
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);
  },

  async down (queryInterface, Sequelize) {
     await queryInterface.bulkDelete(TABLES.Roles, null, {});

  }
};
