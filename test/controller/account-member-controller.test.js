const { expect } = require('../setup');
const { accountMemberController } = require('../../controller');

describe('Account Member Controller', () => {
  it('should have an addMember method', () => {
    expect(accountMemberController.addMember).to.be.a('function');
  });
});
