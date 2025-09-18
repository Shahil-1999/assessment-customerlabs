const { expect } = require('../setup');
const { incomingDataController } = require('../../controller');

describe('Incoming Data Controller', () => {
  it('should have a receiveData method', () => {
    expect(incomingDataController.receiveData).to.be.a('function');
  });
});
