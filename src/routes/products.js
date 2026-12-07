/**
 * Build Express router for /products
 *
 * Endpoints:
 * GET /products
 * GET /products/:id
 * POST /products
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

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

function parsePositiveInt(value, name, defaultValue, max) {
  if (value === undefined) return defaultValue;
  if (!/^\d+$/.test(value) || parseInt(value, 10) < 1) {
    const err = new Error(`${name} must be a positive integer`);
    err.statusCode = 400;
    throw err;
  }
  return Math.min(parseInt(value, 10), max || Infinity);
}

router.get('/', async (req, res) => {
  try {
    const filters = {
      name: req.query.name,
      minPrice: req.query.minPrice ? parseFloat(req.query.minPrice) : undefined,
      maxPrice: req.query.maxPrice ? parseFloat(req.query.maxPrice) : undefined
    };
    const page = parsePositiveInt(req.query.page, 'page', DEFAULT_PAGE);
    const limit = parsePositiveInt(req.query.limit, 'limit', DEFAULT_LIMIT, MAX_LIMIT);
    const { items, meta } = productService.listPaginated(filters, { page, limit });
    res.json({ data: items, meta });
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
