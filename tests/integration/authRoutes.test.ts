import request from 'supertest';
import app from '../../src/app';

describe('Routes auth', () => {
  it('permet de créer un utilisateur puis de se connecter', async () => {
    const registerResponse = await request(app).post('/auth/register').send({
      username: `user-${Date.now()}`,
      password: 'motdepasse123',
      role: 'admin',
    });

    expect(registerResponse.status).toBe(201);
    expect(registerResponse.body.user).toBeDefined();

    const loginResponse = await request(app).post('/auth/login').send({
      username: registerResponse.body.user.username,
      password: 'motdepasse123',
    });

    expect(loginResponse.status).toBe(200);
    expect(loginResponse.body.token).toBeDefined();
    expect(loginResponse.body.user.username).toBe(registerResponse.body.user.username);
  });
});

