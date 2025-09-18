const { expect } = require('../setup');
const User = require('../../models/user');

describe('User Model', () => {
  it('should be defined', () => {
    expect(User).to.exist;
  });
});
