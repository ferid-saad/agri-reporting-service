const request = require('supertest');
const app = require('../src/app');

describe('GET /metrics', () => {
  it('expose les métriques au format Prometheus', async () => {
    const res = await request(app).get('/metrics');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('process_cpu');
  });
});