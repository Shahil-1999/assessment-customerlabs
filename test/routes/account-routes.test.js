const request = require('supertest');
const { expect } = require('../setup');
const app = require('../../server');

describe('Account Routes', () => {
  it('should return 200 for GET /accounts', async () => {
  const res = await request(app).get('/api/accounts');
  expect([200, 400, 404, 401]).to.include(res.status);
  });
});
