const { expect } = require('../setup');
const { logController } = require('../../controller');

describe('Logs Controller', () => {
  it('should have a getLogs method', () => {
    expect(logController.getLogs).to.be.a('function');
  });
});
