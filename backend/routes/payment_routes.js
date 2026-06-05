const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/payment_controllers');

router.post('/checkout', paymentController.processCheckout);

module.exports = router;