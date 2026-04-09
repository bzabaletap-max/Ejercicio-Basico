const request = require('supertest');
const app = require('../src/index'); // Adjust the path if necessary

describe('GET /', () => {
  it('Debería devolver 200', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
  });

  it('Debería devolver el texto esperado', async () => {
    const res = await request(app).get('/');
    expect(res.text).toBe('Hello, World!');
  });
});