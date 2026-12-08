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

  describe('PUT /products/:id', () => {
    let product;

    beforeEach(async () => {
      const response = await request(app)
        .post('/products')
        .send({ name: 'Mouse', price: 25.5, tags: ['electronics'] });
      product = response.body.data;
    });

    afterEach(async () => {
      await request(app).delete(`/products/${product.id}`);
    });

    it('replaces a product with validated and normalized fields', async () => {
      const response = await request(app)
        .put(`/products/${product.id}`)
        .send({ name: ' Keyboard ', price: '30' });
      expect(response.status).toBe(200);
      expect(response.body.data).toEqual({ id: product.id, name: 'Keyboard', price: 30 });
      const fetched = await request(app).get(`/products/${product.id}`);
      expect(fetched.body.data).toEqual(response.body.data);
    });

    it.each(['unknown', 'id', '__proto__'])('rejects the unknown field %s without changing the product', async (field) => {
      const input = JSON.parse(`{"name":"Keyboard","price":30,"${field}":"unexpected"}`);
      const response = await request(app).put(`/products/${product.id}`).send(input);
      expect(response.status).toBe(400);
      expect(response.body.error.message).toContain(field);
      const fetched = await request(app).get(`/products/${product.id}`);
      expect(fetched.body.data).toEqual(product);
    });

    it('rejects invalid or incomplete replacement input', async () => {
      const response = await request(app)
        .put(`/products/${product.id}`)
        .send({ price: 30 });
      expect(response.status).toBe(400);
      expect(response.body.error.message).toContain('Name');
      const fetched = await request(app).get(`/products/${product.id}`);
      expect(fetched.body.data).toEqual(product);
    });

    it('rejects a non-object request body', async () => {
      const response = await request(app)
        .put(`/products/${product.id}`)
        .send([]);
      expect(response.status).toBe(400);
      expect(response.body.error.message).toContain('object');
      const fetched = await request(app).get(`/products/${product.id}`);
      expect(fetched.body.data).toEqual(product);
    });

    it('returns 404 for a missing product', async () => {
      const response = await request(app)
        .put('/products/missing')
        .send({ name: 'Keyboard', price: 30 });
      expect(response.status).toBe(404);
    });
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