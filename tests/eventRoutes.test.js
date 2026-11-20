const request = require('supertest');
const app = require('../app');
const { resetEvents } = require('../services/eventService');

// Vor jedem Test den In-Memory-Speicher leeren, damit die Tests unabhängig voneinander sind
beforeEach(() => {
  resetEvents();
});

describe('GET /', () => {
  test('responds with 200 and shows the empty state', async () => {
    const response = await request(app).get('/');

    expect(response.status).toBe(200);
    expect(response.text).toContain('No events yet');
  });
});

describe('POST /events', () => {
  test('creates an event and redirects to the home page', async () => {
    const response = await request(app)
      .post('/events')
      .type('form')
      .send({ title: 'Birthday Party', date: '2026-12-01' });

    expect(response.status).toBe(302);
    expect(response.headers.location).toBe('/');
  });

  test('shows the created event on the home page', async () => {
    await request(app)
      .post('/events')
      .type('form')
      .send({ title: 'Birthday Party', date: '2026-12-01', location: 'Cologne' });

    const response = await request(app).get('/');

    expect(response.text).toContain('Birthday Party');
    expect(response.text).toContain('Cologne');
    expect(response.text).not.toContain('No events yet');
  });

  test('lists events in chronological order', async () => {
    await request(app).post('/events').type('form').send({ title: 'Later Event', date: '2026-12-24' });
    await request(app).post('/events').type('form').send({ title: 'Earlier Event', date: '2026-12-01' });

    const response = await request(app).get('/');

    // Das frühere Event muss im HTML vor dem späteren stehen
    expect(response.text.indexOf('Earlier Event')).toBeLessThan(response.text.indexOf('Later Event'));
  });

  test('responds with 400 and an error message when the title is missing', async () => {
    const response = await request(app)
      .post('/events')
      .type('form')
      .send({ date: '2026-12-01' });

    expect(response.status).toBe(400);
    expect(response.text).toContain('Title and date are required.');
  });

  test('responds with 400 when the date is missing', async () => {
    const response = await request(app)
      .post('/events')
      .type('form')
      .send({ title: 'No Date Event' });

    expect(response.status).toBe(400);
  });

  test('does not store an invalid event', async () => {
    await request(app).post('/events').type('form').send({ title: '   ', date: '2026-12-01' });

    const response = await request(app).get('/');

    expect(response.text).toContain('No events yet');
  });

  test('escapes HTML in the title to prevent XSS', async () => {
    await request(app)
      .post('/events')
      .type('form')
      .send({ title: '<script>alert(1)</script>', date: '2026-12-01' });

    const response = await request(app).get('/');

    expect(response.text).not.toContain('<script>alert(1)</script>');
    expect(response.text).toContain('&lt;script&gt;');
  });
});