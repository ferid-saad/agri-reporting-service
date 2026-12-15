const express = require('express');
const { authenticate } = require('../middleware/auth');
const { agregerParMois } = require('../rapports');

const router = express.Router();

const IRRIGATION_URL = process.env.IRRIGATION_URL || 'http://localhost:3001';

async function fetchArrosages(authorization) {
  const res = await fetch(`${IRRIGATION_URL}/arrosages`, {
    headers: { Authorization: authorization },
  });
  if (!res.ok) {
    throw new Error(`irrigation-service a répondu ${res.status}`);
  }
  return res.json();
}

router.get('/rapports/consommation', authenticate, async (req, res) => {
  try {
    const arrosages = await fetchArrosages(req.headers.authorization);
    res.status(200).json(agregerParMois(arrosages));
  } catch (err) {
    console.error(err.message);
    res.status(502).json({ error: 'irrigation-service indisponible' });
  }
});

module.exports = router;