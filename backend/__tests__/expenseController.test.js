const request = require('supertest');
const app = require('../server');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

describe('Expense API Tests', () => {
  let testExpenseId;

  beforeAll(async () => {
    // Clean up test data
    await prisma.expense.deleteMany({});
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('POST /api/expenses', () => {
    it('should create a new expense', async () => {
      const expenseData = {
        date: '2024-01-15',
        amount: 100.50,
        category: 'grocery',
        description: 'Test expense'
      };

      const response = await request(app)
        .post('/api/expenses')
        .send(expenseData)
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body.amount).toBe(100.50);
      expect(response.body.category).toBe('grocery');
      testExpenseId = response.body.id;
    });

    it('should return 400 for missing required fields', async () => {
      const response = await request(app)
        .post('/api/expenses')
        .send({ amount: 100 })
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });

    it('should return 400 for invalid amount', async () => {
      const response = await request(app)
        .post('/api/expenses')
        .send({
          date: '2024-01-15',
          amount: -10,
          category: 'grocery'
        })
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });
  });

  describe('GET /api/expenses', () => {
    it('should get all expenses', async () => {
      const response = await request(app)
        .get('/api/expenses')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
    });
  });

  describe('GET /api/expenses/:id', () => {
    it('should get expense by ID', async () => {
      const response = await request(app)
        .get(`/api/expenses/${testExpenseId}`)
        .expect(200);

      expect(response.body).toHaveProperty('id', testExpenseId);
    });

    it('should return 404 for non-existent expense', async () => {
      const response = await request(app)
        .get('/api/expenses/99999')
        .expect(404);

      expect(response.body).toHaveProperty('error');
    });
  });

  describe('PUT /api/expenses/:id', () => {
    it('should update an expense', async () => {
      const response = await request(app)
        .put(`/api/expenses/${testExpenseId}`)
        .send({ amount: 150.75 })
        .expect(200);

      expect(response.body.amount).toBe(150.75);
    });
  });

  describe('DELETE /api/expenses/:id', () => {
    it('should delete an expense', async () => {
      await request(app)
        .delete(`/api/expenses/${testExpenseId}`)
        .expect(200);

      const response = await request(app)
        .get(`/api/expenses/${testExpenseId}`)
        .expect(404);
    });
  });

  describe('GET /api/expenses/summary/daily/:date', () => {
    it('should get daily summary', async () => {
      // Create a test expense for today
      const today = new Date().toISOString().split('T')[0];
      await request(app)
        .post('/api/expenses')
        .send({
          date: today,
          amount: 50,
          category: 'petrol'
        });

      const response = await request(app)
        .get(`/api/expenses/summary/daily/${today}`)
        .expect(200);

      expect(response.body).toHaveProperty('total');
      expect(response.body).toHaveProperty('count');
      expect(response.body).toHaveProperty('categoryBreakdown');
    });
  });
});

