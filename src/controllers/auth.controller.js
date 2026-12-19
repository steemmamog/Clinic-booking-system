const authService = require('../services/auth.service');

async function register(req, res, next) {
  try {
    const user = await authService.register(req.body);
    res.status(201).json({ user });
  } catch (error) {
    next(error);
  }
}

async function login(req, res) {
  res.status(501).json({ message: 'login not implemented yet' });
}

module.exports = { register, login };