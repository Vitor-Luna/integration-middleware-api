require('dotenv').config();

const express = require('express');

const integrationController = require('./controllers/integrationController');
const authMiddleware = require('./middlewares/authMiddleware');
const errorMiddleware = require('./middlewares/errorMiddleware');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./docs/swagger');

const app = express();

app.get('/', (req, res) => {
  res.json({
    service: 'Integration Middleware API',
    status: 'UP',
    environment: process.env.NODE_ENV || 'production'
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'UP',
    timestamp: new Date().toISOString()
  });
});

app.use(express.json());
app.use(express.text({ type: 'application/xml' }));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.post(
  '/api/integrate',
  authMiddleware,
  integrationController.handle
);

app.post(
  '/api/integrate/xml',
  authMiddleware,
  integrationController.integrateXml
);

app.use(errorMiddleware);

module.exports = app;
