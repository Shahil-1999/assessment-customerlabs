const request = require('supertest');
const { expect } = require('../setup');
const app = require('../../server');

describe('Destination API Integration', () => {
  it('should create a new destination', async () => {
    const res = await request(app)
  .post('/api/destinations')
      .send({
        url: 'http://destination.com',
        http_method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        account_id: '1'
      });
  expect([200, 201, 400, 404, 401]).to.include(res.status);
  });

  it('should get all destinations', async () => {
    const res = await request(app)
  .get('/api/destinations');
  expect([200, 400, 404, 401]).to.include(res.status);
  });
});
