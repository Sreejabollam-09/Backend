const express = require('express');
const router = express.Router();
const userController = require('../controllers/user_controller');

// Double-check that these exact property names are matched:
router.post('/register', userController.handleRegister);
router.post('/login', userController.handleLogin);

module.exports = router;