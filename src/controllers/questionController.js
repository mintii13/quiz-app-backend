const Question = require('../models/Question');

const createQuestion = async (req, res) => {
    try {
        const { text, options, correctAnswerIndex } = req.body;

        if (correctAnswerIndex >= options.length) {
            return res.status(400).json({ success: false, message: 'Correct answer index is out of range' });
        }

        const question = await Question.create({ text, options, correctAnswerIndex });
        res.status(201).json({ success: true, data: question });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

const getQuestions = async (req, res) => {
    try {
        const questions = await Question.find();
        res.status(200).json({ success: true, count: questions.length, data: questions });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const getQuestionById = async (req, res) => {
    try {
        const question = await Question.findById(req.params.id);
        if (!question) return res.status(404).json({ success: false, message: 'Question not found' });
        res.status(200).json({ success: true, data: question });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const updateQuestion = async (req, res) => {
    try {
        const { text, options, correctAnswerIndex } = req.body;

        if (correctAnswerIndex && options && correctAnswerIndex >= options.length) {
            return res.status(400).json({ success: false, message: 'Correct answer index is out of range' });
        }

        const question = await Question.findByIdAndUpdate(
            req.params.id,
            { text, options, correctAnswerIndex },
            { new: true, runValidators: true }
        );

        if (!question) return res.status(404).json({ success: false, message: 'Question not found' });
        res.status(200).json({ success: true, data: question });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

const deleteQuestion = async (req, res) => {
    try {
        const question = await Question.findByIdAndDelete(req.params.id);
        if (!question) return res.status(404).json({ success: false, message: 'Question not found' });
        res.status(200).json({ success: true, message: 'Question deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { createQuestion, getQuestions, getQuestionById, updateQuestion, deleteQuestion };