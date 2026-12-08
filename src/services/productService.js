/**
 * Create an in-memory ProductService.
 *
 * Use a Map to store products.
 *
 * Methods:
 * - list(filters)
 * - getById(id)
 * - create(input)
 * - replace(id, input)
 * - update(id, patch)
 * - remove(id)
 *
 * Requirements:
 * - Use validateProductInput and createProduct
 * - Throw errors with statusCode property (400, 404)
 * - Export singleton instance
 */
/**
 * @class ProductService
 * @description Service for managing products in-memory.
 *
 * @method list
 * @param {Object} filters - Filters for listing products.
 * @param {string} [filters.name] - Filter by product name.
 * @param {number} [filters.minPrice] - Filter by minimum price.
 * @param {number} [filters.maxPrice] - Filter by maximum price.
 * @returns {Array} List of products matching filters.
 *
 * @method getById
 * @param {string} id - Product ID.
 * @returns {Object} Product with the given ID.
 * @throws {Error} If product not found (statusCode 404).
 *
 * @method create
 * @param {Object} input - Product input.
 * @returns {Object} Created product.
 * @throws {Error} If input is invalid (statusCode 400).
 *
 * @method update
 * @param {string} id - Product ID.
 * @param {Object} patch - Product fields to update.
 * @returns {Object} Updated product.
 * @throws {Error} If product not found (statusCode 404) or input is invalid (statusCode 400).
 *
 * @method remove
 * @param {string} id - Product ID.
 * @throws {Error} If product not found (statusCode 404).
 */
const { validateProductInput, createProduct } = require('../models/product');

class ProductService {
  constructor() {
    this.products = new Map();
  }

  list(filters) {
    let result = Array.from(this.products.values());
    if (filters) {
      if (filters.name) {
        result = result.filter(p => p.name.includes(filters.name));
      }
      if (filters.minPrice) {
        result = result.filter(p => p.price >= filters.minPrice);
      }
      if (filters.maxPrice) {
        result = result.filter(p => p.price <= filters.maxPrice);
      }
    }
    return result;
  }

  getById(id) {
    const product = this.products.get(id);
    if (!product) {
      const error = new Error('Product not found');
      error.statusCode = 404;
      throw error;
    }
    return product;
  }

  create(input) {
    const { value, error } = createProduct(input);
    if (error) {
      const err = new Error(error);
      err.statusCode = 400;
      throw err;
    }
    this.products.set(value.id, value);
    return value;
  }

  replace(id, input) {
    this.getById(id);
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      const err = new Error('Product input must be an object.');
      err.statusCode = 400;
      throw err;
    }
    const unknownFields = Object.keys(input).filter(key => !['name', 'price', 'tags'].includes(key));
    if (unknownFields.length) {
      const err = new Error(`Unknown fields: ${unknownFields.join(', ')}`);
      err.statusCode = 400;
      throw err;
    }
    const { value, error } = validateProductInput(input);
    if (error) {
      const err = new Error(error);
      err.statusCode = 400;
      throw err;
    }
    const product = { id, ...value };
    this.products.set(id, product);
    return product;
  }

  update(id, patch) {
    const existing = this.getById(id);
    const updated = { ...existing, ...patch };
    const { value, error } = validateProductInput(updated);
    if (error) {
      const err = new Error(error);
      err.statusCode = 400;
      throw err;
    }
    this.products.set(id, { id, ...value });
    return this.products.get(id);
  }

  remove(id) {
    if (!this.products.has(id)) {
      const error = new Error('Product not found');
      error.statusCode = 404;
      throw error;
    }
    this.products.delete(id);
  }
}

module.exports = new ProductService();