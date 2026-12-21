require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, User, Service, Availability } = require('../models');

async function findOrCreateUser({ name, email, role, password }) {
  const existing = await User.findOne({ where: { email } });
  if (existing) return existing;

  const passwordHash = await bcrypt.hash(password, 12);
  return User.create({ name, email, role, passwordHash });
}

async function seed() {
  const password = process.env.SEED_PASSWORD;
  if (!password || password.length < 12) {
    throw new Error('Set SEED_PASSWORD to a value of at least 12 characters');
  }

  const admin = await findOrCreateUser({
    name: 'Clinic Admin',
    email: 'admin@clinic.example.com',
    role: 'admin',
    password,
  });

  const provider = await findOrCreateUser({
    name: 'Dr Grace Okafor',
    email: 'doctor@clinic.example.com',
    role: 'provider',
    password,
  });

  let service = await Service.findOne({ where: { providerId: provider.id } });
  if (!service) {
    service = await Service.create({
      name: 'General Consultation',
      durationMinutes: 30,
      price: 5000,
      providerId: provider.id,
    });
  }

  const hasSchedule = await Availability.count({ where: { providerId: provider.id } });
  if (!hasSchedule) {
    // Monday to Friday, 09:00 to 17:00 (Africa/Lagos time)
    await Availability.bulkCreate(
      [1, 2, 3, 4, 5].map((dayOfWeek) => ({
        providerId: provider.id,
        dayOfWeek,
        startTime: '09:00',
        endTime: '17:00',
      }))
    );
  }

  console.log('Seed complete');
  console.log(`admin:    ${admin.email}`);
  console.log(`provider: ${provider.email}  id=${provider.id}`);
  console.log(`service:  ${service.name}  id=${service.id}`);
}

seed()
  .catch((error) => {
    console.error('Seed failed:', error.message);
    process.exitCode = 1;
  })
  .finally(() => sequelize.close());