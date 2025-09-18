const request = require('supertest');
const { expect } = require('../setup');
const app = require('../../server');

describe('Incoming Data API', () => {
  it('should reject when headers are missing', async () => {
    const res = await request(app)
  .post('/api/incoming-data/server/incoming_data')
      .send({ key: 'value' });

  expect(res.status).to.equal(400);
  expect(res.body.success).to.equal(false);
  });

  it('should reject when token is invalid', async () => {
    const res = await request(app)
  .post('/api/incoming-data/server/incoming_data')
      .set('CL-X-TOKEN', 'fake')
      .set('CL-X-EVENT-ID', '12345')
      .send({ test: true });

  console.log('Incoming Data Invalid Token Response:', res.body);
  expect([401, 500]).to.include(res.status);
  expect(res.body.success).to.equal(false);
  });
});
