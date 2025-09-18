const { expect } = require('../setup');
const Logs = require('../../models/logs');

describe('Logs Model', () => {
  it('should be defined', () => {
    expect(Logs).to.exist;
  });
});
