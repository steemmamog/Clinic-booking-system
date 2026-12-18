'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('AvailabilityExceptions', {
      id: {
        type: Sequelize.UUID,
        primaryKey: true,
      },
      providerId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id',
        },
      },
      date: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      reason: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });

    await queryInterface.addIndex('AvailabilityExceptions', ['providerId', 'date'], {
      unique: true,
      name: 'availability_exceptions_provider_date_unique',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('AvailabilityExceptions');
  },
};