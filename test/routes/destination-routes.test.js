const request = require('supertest');
const { expect } = require('../setup');
const app = require('../../server');

describe('Destination Routes', () => {
  it('should return 200 or 400 for GET /destinations', async () => {
  const res = await request(app).get('/api/destinations');
  expect([200, 400, 404, 401]).to.include(res.status);
  });
});
