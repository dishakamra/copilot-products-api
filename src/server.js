/**
 * Create Express app:
 * - use express.json()
 * - mount products router at /products
 * - add GET /health -> { status: "ok" }
 * - add global error handler
 * - listen on process.env.PORT or 3000
 * - export app for testing
 */
const express = require('express');

const productsRouter = require('./routes/products');

const app = express();

app.use(express.json());
app.use('/products', productsRouter);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({ error: { message: err.message } });
});

const port = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

module.exports = app;