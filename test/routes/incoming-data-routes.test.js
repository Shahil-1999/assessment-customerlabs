const request = require('supertest');
const { expect } = require('../setup');
const app = require('../../server');

describe('Incoming Data Routes', () => {
  it('should return 400 for POST /server/incoming_data with missing headers', async () => {
  const res = await request(app).post('/api/incoming-data/server/incoming_data').send({});
  expect([400, 401]).to.include(res.status);
  });
});
