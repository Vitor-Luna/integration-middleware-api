jest.mock('../src/services/erpService', () => ({
  send: jest.fn()
}));

const erpService = require('../src/services/erpService');
const request = require('supertest');
const app = require('../src/app');

describe('Integration Middleware API', () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('deve retornar 401 sem token', async () => {
    const res = await request(app)
      .post('/api/integrate')
      .send({ customerId: 'C1', orderValue: 100 });

    expect(res.statusCode).toBe(401);
  });

  it('deve integrar com sucesso via JSON', async () => {
    erpService.send.mockResolvedValueOnce({
      erpProtocol: 12345,
      receivedAt: new Date().toISOString()
    });

    const res = await request(app)
      .post('/api/integrate')
      .set('Authorization', 'Bearer integration-token')
      .send({
        customerId: 'C123',
        orderValue: 2500
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('correlationId');
    expect(res.body.status).toBe('SUCCESS');
  });

  it('deve integrar com sucesso via XML', async () => {
    erpService.send.mockResolvedValueOnce({
      erpProtocol: 67890,
      receivedAt: new Date().toISOString()
    });

    const res = await request(app)
      .post('/api/integrate/xml')
      .set('Authorization', 'Bearer integration-token')
      .set('Content-Type', 'application/xml')
      .send(`
        <request>
          <customerId>C123</customerId>
          <orderValue>2500</orderValue>
        </request>
      `);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('correlationId');
    expect(res.body.status).toBe('SUCCESS');
  });

});
