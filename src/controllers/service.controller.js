const catalogService = require('../services/catalog.service');

async function create(req, res, next) {
  try {
    const service = await catalogService.createService(req.user, req.body);
    res.status(201).json({ service });
  } catch (error) {
    next(error);
  }
}

async function list(req, res, next) {
  try {
    const services = await catalogService.listServices();
    res.status(200).json({ services });
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const service = await catalogService.updateService(req.user, req.params.id, req.body);
    res.status(200).json({ service });
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    await catalogService.deleteService(req.user, req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = { create, list, update, remove };
