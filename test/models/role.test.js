const { expect } = require('../setup');
const Role = require('../../models/role');

describe('Role Model', () => {
  it('should be defined', () => {
    expect(Role).to.exist;
  });
});
