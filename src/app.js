const express = require('express');

const integrationController = require('./controllers/integrationController');
const authMiddleware = require('./middlewares/authMiddleware');
const errorMiddleware = require('./middlewares/errorMiddleware');

const app = express();

app.use(express.json());

app.post('/api/integrate', authMiddleware, integrationController.handle);

app.use(errorMiddleware);

module.exports = app;
