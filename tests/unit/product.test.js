/**
 * Write Jest tests for validateProductInput.
 *
 * Cover:
 * - valid product
 * - missing name
 * - short name
 * - price <= 0
 * - invalid tags
 *
 * Ensure assertions check error messages and normalized values.
 */
const { validateProductInput } = require('../../src/models/product');

describe('validateProductInput', () => {
  it('should validate a correct product', () => {
    const input = { name: 'Mouse', price: 25.5, tags: ['electronics'] };
    const result = validateProductInput(input);
    expect(result.error).toBeNull();
    expect(result.value).toEqual(input);
  });

  it('should return error for missing name', () => {
    const input = { price: 25.5, tags: ['electronics'] };
    const result = validateProductInput(input);
    expect(result.error).toContain('Name must be a string between 2 and 80 characters.');
  });

  it('should return error for short name', () => {
    const input = { name: 'M', price: 25.5, tags: ['electronics'] };
    const result = validateProductInput(input);
    expect(result.error).toContain('Name must be a string between 2 and 80 characters.');
  });

  it('should return error for price <= 0', () => {
    const input = { name: 'Mouse', price: 0, tags: ['electronics'] };
    const result = validateProductInput(input);
    expect(result.error).toContain('Price must be a number greater than 0.');
  });

  it('should return error for invalid tags', () => {
    const input = { name: 'Mouse', price: 25.5, tags: 'electronics' };
    const result = validateProductInput(input);
    expect(result.error).toContain('Tags must be an array of strings.');
  });
});

