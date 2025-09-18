const { expect } = require('../setup');
const { destinationSchema } = require('../../validation/destination-validation');

describe('Destination Validation', () => {
  it('should be a Joi schema object', () => {
    expect(destinationSchema).to.exist;
    expect(destinationSchema.validate).to.be.a('function');
  });
});
