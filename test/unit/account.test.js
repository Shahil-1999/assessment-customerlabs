const { expect } = require('../setup');
const { accountController } = require('../../controller');
const sinon = require('sinon');
const { Account } = require('../../models');

describe('Account Controller - Unit Tests', () => {
  it('should create an account successfully', async () => {
    const mockReq = { body: { account_name: 'Test Account', website: 'http://test.com', created_by: 'user1', updated_by: 'user1' } };
    const mockRes = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };

    sinon.stub(Account, 'create').resolves({ account_id: 1, ...mockReq.body });

    await accountController.createAccount(mockReq, mockRes);

    expect(mockRes.status.calledWith(201)).to.be.true;
    expect(mockRes.json.calledWithMatch({ success: true })).to.be.true;

    Account.create.restore();
  });
});
