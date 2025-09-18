const { expect } = require('../setup');
const { memberSchema } = require('../../validation/member-validation');

describe('Member Validation', () => {
  it('should be a Joi schema object', () => {
    expect(memberSchema).to.exist;
    expect(memberSchema.validate).to.be.a('function');
  });
});
