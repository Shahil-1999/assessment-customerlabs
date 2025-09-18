const { expect } = require('../setup');
const { accountSchema } = require('../../validation/account-validation');

describe('Account Validation', () => {
  it('should be a Joi schema object', () => {
    expect(accountSchema).to.exist;
    expect(accountSchema.validate).to.be.a('function');
  });
});
