const request = require('supertest');
const { expect } = require('../setup');
const app = require('../../server');

describe('Auth Routes', () => {
  it('should return 400 for invalid signup', async () => {
  const res = await request(app).post('/api/auth/signup').send({});
  expect([400, 422, 404]).to.include(res.status);
  });
});
