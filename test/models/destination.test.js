const { expect } = require('../setup');
const Destination = require('../../models/destination');

describe('Destination Model', () => {
  it('should be defined', () => {
    expect(Destination).to.exist;
  });
});
