'use strict';

module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query('CREATE EXTENSION IF NOT EXISTS btree_gist;');
    await queryInterface.sequelize.query(`
      ALTER TABLE "Bookings"
      ADD CONSTRAINT bookings_no_overlap
      EXCLUDE USING gist (
        "providerId" WITH =,
        tstzrange("startAt", "endAt") WITH &&
      )
      WHERE (status IN ('pending', 'confirmed'));
    `);
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query(
      'ALTER TABLE "Bookings" DROP CONSTRAINT IF EXISTS bookings_no_overlap;'
    );
  },
};