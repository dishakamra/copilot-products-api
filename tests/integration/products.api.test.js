/**
 * Write SuperTest integration tests for Products API.
 *
 * Flow:
 * 1. POST create product
 * 2. GET by id
 * 3. PATCH update
 * 4. GET list with query filter
 * 5. DELETE product
 * 6. GET deleted product -> expect 404
 *
 * Also test:
 * - POST invalid input -> 400
 *
 * Import app from src/server.js
 * Avoid brittle timestamp assertions.
 */
const request = require('supertest');
const app = require('../../src/server');
describe('Products API', () => {
  let createdProductId;

  it('should create a product', async () => {
    const response = await request(app)
      .post('/products')
      .send({ name: 'Mouse', price: 25.5, tags: ['electronics'] });
    expect(response.status).toBe(200);
    expect(response.body.data).toHaveProperty('id');
    createdProductId = response.body.data.id;
  });

  it('should get the product by id', async () => {
    const response = await request(app).get(`/products/${createdProductId}`);
    expect(response.status).toBe(200);
    expect(response.body.data).toHaveProperty('id', createdProductId);
  });

  it('should update the product', async () => {
    const response = await request(app)
      .patch(`/products/${createdProductId}`)
      .send({ price: 30 });
    expect(response.status).toBe(200);
    expect(response.body.data).toHaveProperty('price', 30);
  });

  it('should get the list of products with query filter', async () => {
    const response = await request(app).get('/products?name=Mouse');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body.data)).toBe(true);
  });

  it('should paginate the list of products', async () => {
    const response = await request(app).get('/products?page=1&limit=1');
    expect(response.status).toBe(200);
    expect(response.body.data.length).toBeLessThanOrEqual(1);
    expect(response.body.meta).toMatchObject({ page: 1, limit: 1 });
    expect(response.body.meta.total).toBeGreaterThanOrEqual(1);
  });

  it('should return 400 for invalid pagination params', async () => {
    const response = await request(app).get('/products?page=0');
    expect(response.status).toBe(400);
  });

  it('should delete the product', async () => {
    const response = await request(app).delete(`/products/${createdProductId}`);
    expect(response.status).toBe(200);
  });

  it('should return 404 for deleted product', async () => {
    const response = await request(app).get(`/products/${createdProductId}`);
    expect(response.status).toBe(404);
  });

  it('should return 400 for invalid input', async () => {
    const response = await request(app)
      .post('/products')
      .send({ name: '', price: -5, tags: 'invalid' });
    expect(response.status).toBe(400);
  });
});