const express = require('express');
const router = express.Router();

router.get('/legacy-products', async (req, res) => {
  try {
    const data = [{ id: '1', name: 'Old Mouse', price: '10' }];
    res.json({ data });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: { message: err.message } });
  }
});

module.exports = router;
