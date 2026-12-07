/**
 * Create a Product model helper.
 * Fields:
 * - id: string
 * - name: string (required, 2-80 chars)
 * - price: number (required, > 0)
 * - tags: optional string[]
 *
 * Export:
 * - validateProductInput(input)
 * - createProduct(input)
 *
 * Rules:
 * - trim name
 * - convert price to number if string
 * - return { value, error }
 * - error must contain readable message
 */
const { randomUUID } = require('crypto');

function validateProductInput(input) {
  const errors = [];
  const value = {};

  if (!input.name || typeof input.name !== 'string' || input.name.trim().length < 2 || input.name.trim().length > 80) {
    errors.push('Name must be a string between 2 and 80 characters.');
  } else {
    value.name = input.name.trim();
  }

  const price = typeof input.price === 'string' ? parseFloat(input.price) : input.price;
  if (isNaN(price) || price <= 0) {
    errors.push('Price must be a number greater than 0.');
  } else {
    value.price = price;
  }

  if (input.tags) {
    if (!Array.isArray(input.tags) || !input.tags.every(tag => typeof tag === 'string')) {
      errors.push('Tags must be an array of strings.');
    } else {
      value.tags = input.tags;
    }
  }

  return {
    value,
    error: errors.length ? errors.join(', ') : null
  };
}

function createProduct(input) {
  const { value, error } = validateProductInput(input);
  if (error) {
    return { value: null, error };
  }
  return {
    value: { id: randomUUID(), ...value },
    error: null
  };
}

module.exports = {
  validateProductInput,
  createProduct
};
