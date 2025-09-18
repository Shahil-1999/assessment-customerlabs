const { expect } = require('../setup');
const { accountController } = require('../../controller');
const sinon = require('sinon');
const { Account } = require('../../models');

describe('Account Controller', () => {
  it('should create an account', async () => {
    const req = { body: { account_name: 'Test', website: 'http://test.com' } };
    const res = { status: sinon.stub().returnsThis(), json: sinon.stub() };
    sinon.stub(Account, 'create').resolves({ id: 1, ...req.body });
    await accountController.createAccount(req, res);
    expect(res.status.calledWith(201)).to.be.true;
    expect(res.json.calledWithMatch({ success: true })).to.be.true;
    Account.create.restore();
  });
});
