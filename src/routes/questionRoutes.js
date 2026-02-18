const express = require('express');
const router = express.Router();
const {
    createQuestion,
    getQuestions,
    getQuestionById,
    updateQuestion,
    deleteQuestion
} = require('../controllers/questionController');
const { verifyUser, verifyAdmin } = require('../middleware/authMiddleware');

router.route('/')
    .get(getQuestions) // Mọi người đều lấy được câu hỏi để làm bài
    .post(verifyUser, verifyAdmin, createQuestion); // Chỉ Admin mới được tạo

router.route('/:id')
    .get(getQuestionById)
    .put(verifyUser, verifyAdmin, updateQuestion)    // Chỉ Admin mới được sửa
    .delete(verifyUser, verifyAdmin, deleteQuestion); // Chỉ Admin mới được xóa

module.exports = router;