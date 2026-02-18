const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Please add a username'],
        unique: true
    },
    password: {
        type: String,
        required: [true, 'Please add a password']
    },
    admin: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

// Middleware mã hóa mật khẩu trước khi lưu (Pre-save hook)
userSchema.pre('save', async function(next) {
    // Nếu password không bị sửa đổi thì bỏ qua
    if (!this.isModified('password')) {
        next();
    }
    // Tạo muối (salt) và hash password
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Method kiểm tra mật khẩu (được gọi khi login)
userSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);