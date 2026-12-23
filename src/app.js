const express = require('express');
const { metricsMiddleware, metricsHandler } = require('./metrics');

const app = express();
app.use(express.json());
app.use(metricsMiddleware);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'reporting-service' });
});

app.get('/metrics', metricsHandler);

app.use('/', require('./routes/rapports'));

module.exports = app;