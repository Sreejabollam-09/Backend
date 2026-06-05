const User = require('../models/user_model');

// ==========================================
// 1. USER REGISTRATION (Create Account)
// ==========================================
exports.handleRegister = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Validation: Ensure all fields are filled out
        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields (username, email, password) are required." });
        }

        // Check if the user already exists in the database
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "This email is already registered. Please login instead." });
        }

        // Create a new user document instance
        const newUser = new User({
            username,
            email,
            password 
        });

        // Save the document to your MongoDB 'users' collection
        await newUser.save();

        // Send a success status back to the frontend
        return res.status(201).json({ message: "Registration successful!" });

    } catch (error) {
        console.error("Registration Error:", error);
        return res.status(500).json({ 
            message: "Internal server error during registration.", 
            error: error.message 
        });
    }
};

// ==========================================
// 2. USER LOGIN (Sign In)
// ==========================================
exports.handleLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validation: Ensure credentials are provided
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required." });
        }

        // FIXED: Change variable name from 'username' to 'user'
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or account does not exist." });
        }

        // Check if password matches the database record
        if (user.password !== password) {
            return res.status(400).json({ message: "Incorrect password. Please try again." });
        }

        // Successful authentication: Send user details back to frontend
        return res.status(200).json({ 
            message: "Login successful!", 
            userId: user._id,
            username: user.username 
        });

    } catch (error) {
        console.error("Login Error:", error);
        return res.status(500).json({ 
            message: "Internal server error during authentication.", 
            error: error.message 
        });
    }
};