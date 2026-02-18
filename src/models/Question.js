const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    text: {
        type: String,
        required: [true, 'Please provide question text'],
        trim: true
    },
    options: {
        type: [String],
        required: [true, 'Please provide at least 2 options'],
        validate: {
            validator: function(options) {
                return options.length >= 2;
            },
            message: 'At least 2 options are required'
        }
    },
    correctAnswerIndex: {
        type: Number,
        required: [true, 'Please provide correct answer index'],
        min: [0, 'Correct answer index must be at least 0']
    }
}, {
    timestamps: true
});

const Question = mongoose.model('Question', questionSchema);
module.exports = Question;