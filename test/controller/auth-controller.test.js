const { expect } = require('../setup');
const { authController } = require('../../controller');

describe('Auth Controller', () => {
  it('should have a signup method', () => {
    expect(authController.signup).to.be.a('function');
  });
});
