const { expect } = require('../setup');
const validate = require('../../middleware/validation-middleware');

describe('Validation Middleware', () => {
  it('should be a function', () => {
    expect(validate).to.be.a('function');
  });
});
