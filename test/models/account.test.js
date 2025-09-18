const { expect } = require('../setup');
const Account = require('../../models/account');

describe('Account Model', () => {
  it('should be defined', () => {
    expect(Account).to.exist;
  });
});
