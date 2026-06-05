const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');

// 1. Import all route modules
const userRoutes = require('./routes/user_routes');
const productRoutes = require('./routes/product_routes');
const cartRoutes = require('./routes/cart_routes');
const paymentRoutes = require('./routes/payment_routes');

const app = express();

// 2. Middleware Configurations
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve all static HTML files from your frontend folder
app.use(express.static(path.join(__dirname, '../frontend'))); 

// 3. Register Global API Endpoint Routes
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/payments', paymentRoutes);

// 4. Connect to Local MongoDB instance
mongoose.connect('mongodb://localhost:27017/ecommerce_db')
    .then(() => console.log('MongoDB connected successfully.'))
    .catch((err) => console.error('Database connection error:', err));

// 5. Start Application Server Listen Loop
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is up and running at http://localhost:3000`);
});