const { Service, User } = require('../models');
const AppError = require('../utils/AppError');

async function createService(user, data) {
  let providerId;

  if (user.role === 'provider') {

    providerId = user.id;
  } else {
    
    if (!data.providerId) {
      throw new AppError(400, 'providerId is required');
    }
    const provider = await User.findOne({
      where: { id: data.providerId, role: 'provider' },
    });
    if (!provider) {
      throw new AppError(404, 'Provider not found');
    }
    providerId = provider.id;
  }

  return Service.create({
    name: data.name,
    durationMinutes: data.durationMinutes,
    price: data.price,
    providerId,
  });
}
async function getServiceForUser(user, id) {
  const service = await Service.findByPk(id);
  if (!service) {
    throw new AppError(404, 'Service not found');
  }

  const isAdmin = user.role === 'admin';
  const isOwner = service.providerId === user.id;
  if (!isAdmin && !isOwner) {
    throw new AppError(403, 'You can only manage your own services');
  }

  return service;
}

async function updateService(user, id, data) {
  const service = await getServiceForUser(user, id);
  await service.update(data);
  return service;
}

async function deleteService(user, id) {
  const service = await getServiceForUser(user, id);

  try {
    await service.destroy();
  } catch (error) {
    if (error.name === 'SequelizeForeignKeyConstraintError') {
      throw new AppError(409, 'This service has bookings and cannot be deleted');
    }
    throw error;
  }
}

module.exports = { createService, listServices, updateService, deleteService };
async function listServices() {
  return Service.findAll({
    include: [{ model: User, as: 'provider', attributes: ['id', 'name'] }],
    order: [['name', 'ASC']],
  });
}

module.exports = { createService, listServices, updateService, deleteService };