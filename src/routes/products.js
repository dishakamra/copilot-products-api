/**
 * Build Express router for /products
 *
 * Endpoints:
 * GET /products
 * GET /products/:id
 * POST /products
 * PUT /products/:id
 * PATCH /products/:id
 * DELETE /products/:id
 *
 * Requirements:
 * - Use productService
 * - Return JSON { data }
 * - On error return { error: { message } }
 * - Use async handlers with try/catch
 */
const express = require('express');
const router = express.Router();
const productService = require('../services/productService');

router.get('/', async (req, res) => {
  try {
    const filters = {
      name: req.query.name,
      minPrice: req.query.minPrice ? parseFloat(req.query.minPrice) : undefined,
      maxPrice: req.query.maxPrice ? parseFloat(req.query.maxPrice) : undefined
    };
    const data = productService.list(filters);
    res.json({ data });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: { message: err.message } });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const data = productService.getById(req.params.id);
    res.json({ data });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: { message: err.message } });
  }
});

router.post('/', async (req, res) => {
  try {
    const data = productService.create(req.body);
    res.json({ data });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: { message: err.message } });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const data = productService.replace(req.params.id, req.body);
    res.json({ data });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: { message: err.message } });
  }
});

router.patch('/:id', async (req, res) => {
  try {
    const data = productService.update(req.params.id, req.body);
    res.json({ data });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: { message: err.message } });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    productService.remove(req.params.id);
    res.json({ data: null });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: { message: err.message } });
  }
});

module.exports = router;
