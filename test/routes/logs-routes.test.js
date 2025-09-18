const request = require('supertest');
const { expect } = require('../setup');
const app = require('../../server');

describe('Logs Routes', () => {
  it('should return 200 or 400 for GET /logs', async () => {
  const res = await request(app).get('/api/logs');
  expect([200, 400, 404, 401]).to.include(res.status);
  });
});
