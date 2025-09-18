const { expect } = require('../setup');
const { destinationController } = require('../../controller');

describe('Destination Controller', () => {
  it('should have a createDestination method', () => {
    expect(destinationController.createDestination).to.be.a('function');
  });
});
