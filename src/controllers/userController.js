const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Hàm tạo JWT Token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'secret123', {
        expiresIn: '30d',
    });
};

// Đăng ký (Register)
const registerUser = async (req, res) => {
    const { username, password, admin } = req.body;
    try {
        // Kiểm tra user tồn tại
        const userExists = await User.findOne({ username });
        if (userExists) return res.status(400).json({ message: 'User already exists' });

        // Tạo user (password sẽ tự hash nhờ pre-save hook ở User Model)
        const user = await User.create({ username, password, admin });

        if (user) {
            res.status(201).json({
                _id: user._id,
                username: user.username,
                admin: user.admin,
                token: generateToken(user._id), // Trả về token ngay khi đăng ký
            });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Đăng nhập (Login)
const loginUser = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username });

        // Dùng hàm matchPassword đã viết trong Model
        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                username: user.username,
                admin: user.admin,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid username or password' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Lấy danh sách users (Task 3)
const getUsers = async (req, res) => {
    try {
        const users = await User.find({});
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { registerUser, loginUser, getUsers };