const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./src/config/database');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

// Route files
const questionRoutes = require('./src/routes/questionRoutes');
const quizRoutes = require('./src/routes/quizRoutes');
const userRoutes = require('./src/routes/userRoutes');

const app = express();

// Body parser
app.use(express.json());

// Enable CORS
app.use(cors());

// Mount routers
app.use('/users', userRoutes);
app.use('/questions', questionRoutes);
app.use('/quizzes', quizRoutes);

// Basic route for testing
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Simple Quiz API',
        endpoints: {
            questions: {
                GET_all: '/questions',
                GET_one: '/questions/:id',
                POST: '/questions',
                PUT: '/questions/:id',
                DELETE: '/questions/:id'
            },
            quizzes: {
                GET_all: '/quizzes',
                GET_one: '/quizzes/:id',
                POST: '/quizzes',
                PUT: '/quizzes/:id',
                DELETE: '/quizzes/:id',
                GET_capital_questions: '/quizzes/:id/populate',
                POST_single_question: '/quizzes/:quizId/question',
                POST_multiple_questions: '/api/quizzes/:quizId/questions'
            }
        }
    });
});

// Handle 404
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Cannot ${req.method} ${req.url}`
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running in on port ${PORT}`);
    console.log(`API available at http://localhost:${PORT}/`);
});

module.exports = app;