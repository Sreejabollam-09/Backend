const Payment = require('../models/payment_model');
const Cart = require('../models/cart_model');

exports.processCheckout = async (req, res) => {
    try {
        const { userId, amount, paymentMethod } = req.body;
        const transactionId = "TXN-" + Math.floor(Math.random() * 100000000);

        const newPayment = new Payment({
            userId,
            amount,
            paymentMethod,
            transactionId,
            status: 'Completed'
        });
        await newPayment.save();
        await Cart.findOneAndDelete({ userId });

        res.status(200).json({ message: "Payment processed successfully!", transactionId });
    } catch (error) {
        res.status(500).json({ message: "Payment pipeline processing failed.", error: error.message });
    }
};