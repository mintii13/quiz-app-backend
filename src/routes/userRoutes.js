const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUsers } = require('../controllers/userController');
const { verifyUser, verifyAdmin } = require('../middleware/authMiddleware');

router.post('/signup', registerUser);
router.post('/login', loginUser);

// Task 3: Chỉ Admin mới được xem list users
router.get('/', verifyUser, verifyAdmin, getUsers);

module.exports = router;