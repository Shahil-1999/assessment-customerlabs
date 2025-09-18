const { expect } = require('../setup');
const { signupSchema, loginSchema } = require('../../validation/auth-validation');

describe('Auth Validation', () => {
  it('should have signup and login schemas', () => {
    expect(signupSchema).to.exist;
    expect(loginSchema).to.exist;
  });
});
