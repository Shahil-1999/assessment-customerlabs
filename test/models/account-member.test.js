const { expect } = require('../setup');
const AccountMember = require('../../models/account-member');

describe('AccountMember Model', () => {
  it('should be defined', () => {
    expect(AccountMember).to.exist;
  });
});
