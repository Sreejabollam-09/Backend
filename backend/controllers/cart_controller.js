const Cart = require('../models/cart_model');

exports.getCart = async (req, res) => {
    try {
        const { userId } = req.query; // Usually extracted from middleware authentication sessions
        const cart = await Cart.findOne({ userId }).populate('items.productId');
        if (!cart) return res.status(200).json({ items: [] });
        res.status(200).json(cart);
    } catch (error) {
        res.status(500).json({ message: "Error fetching cart.", error: error.message });
    }
};

exports.addToCart = async (req, res) => {
    try {
        const { userId, productId, quantity } = req.body;

        let cart = await Cart.findOne({ userId });
        if (!cart) {
            cart = new Cart({ userId, items: [] });
        }

        // Check if product already exists in cart
        const itemIndex = cart.items.findIndex(item => item.productId.toString() === productId);
        if (itemIndex > -1) {
            cart.items[itemIndex].quantity += (quantity || 1);
        } else {
            cart.items.push({ productId, quantity: quantity || 1 });
        }

        await cart.save();
        res.status(200).json({ message: "Item added to cart.", cart });
    } catch (error) {
        res.status(500).json({ message: "Error updating cart.", error: error.message });
    }
};