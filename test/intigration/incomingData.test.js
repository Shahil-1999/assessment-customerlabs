const request = require('supertest');
const app = require('../../server');

describe('Incoming Data API', () => {
  it('should reject when headers are missing', async () => {
    const res = await request(app)
      .post('/api/server/incoming_data')
      .send({ key: 'value' });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/Missing headers/);
  });

  it('should reject when token is invalid', async () => {
    const res = await request(app)
      .post('/api/server/incoming_data')
      .set('CL-X-TOKEN', 'fake')
      .set('CL-X-EVENT-ID', '12345')
      .send({ test: true });

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });
});
