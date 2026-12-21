import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import request from 'supertest'
import { afterAll, afterEach, beforeAll, describe, expect, it, jest } from '@jest/globals'

const api = '/api/v1'
const mongoVersion = '7.0.14'
const testSecret = 'expense-api-test-secret'
const password = 'correct-horse-battery'
const expensePayload = {
  amount: 25.5,
  category: 'Food',
  date: '2026-12-15',
  note: 'Lunch',
}

let app
let mongoServer
let previousSecret

jest.setTimeout(180_000)

beforeAll(async () => {
  previousSecret = process.env.SECRET_KEY
  process.env.SECRET_KEY = testSecret

  mongoServer = await MongoMemoryServer.create({
    binary: { version: mongoVersion },
  })
  await mongoose.connect(mongoServer.getUri())
  app = (await import('../app.js')).default
})

afterEach(async () => {
  await Promise.all(
    Object.values(mongoose.connection.collections).map((collection) => collection.deleteMany({}))
  )
})

afterAll(async () => {
  await mongoose.disconnect()
  if (mongoServer) await mongoServer.stop()

  if (previousSecret === undefined) {
    delete process.env.SECRET_KEY
  } else {
    process.env.SECRET_KEY = previousSecret
  }
})

const registerAndLogin = async (email) => {
  const credentials = { name: 'Test User', email, password }
  const registration = await request(app)
    .post(`${api}/user/register`)
    .send(credentials)
  expect(registration.status).toBe(201)

  const agent = request.agent(app)
  const login = await agent
    .post(`${api}/user/login`)
    .send({ email, password })
  expect(login.status).toBe(200)

  return agent
}

describe('account and expense API', () => {
  it('registers a user and rejects a duplicate email', async () => {
    const user = { name: 'Test User', email: 'duplicate@example.com', password }

    await request(app)
      .post(`${api}/user/register`)
      .send(user)
      .expect(201)
    await request(app)
      .post(`${api}/user/register`)
      .send(user)
      .expect(409)
  })

  it('logs in with the right password, sets a token cookie, and rejects a wrong password', async () => {
    const credentials = { name: 'Test User', email: 'login@example.com', password }
    await request(app).post(`${api}/user/register`).send(credentials).expect(201)

    const agent = request.agent(app)
    const login = await agent
      .post(`${api}/user/login`)
      .send({ email: credentials.email, password })
      .expect(200)

    expect(login.headers['set-cookie']?.join(';')).toContain('token=')
    await agent.get(`${api}/expense`).expect(200)

    await request(app)
      .post(`${api}/user/login`)
      .send({ email: credentials.email, password: 'wrong-password' })
      .expect(401)
  })

  it('creates an expense for a logged-in user', async () => {
    const agent = await registerAndLogin('create-expense@example.com')

    const response = await agent
      .post(`${api}/expense`)
      .send(expensePayload)
      .expect(201)

    expect(response.body.expense).toMatchObject({
      amount: expensePayload.amount,
      category: expensePayload.category,
      note: expensePayload.note,
    })
  })

  it('rejects an expense with a negative amount', async () => {
    const agent = await registerAndLogin('negative-expense@example.com')

    await agent
      .post(`${api}/expense`)
      .send({ ...expensePayload, amount: -1 })
      .expect(400)
  })

  it('rejects expense requests without a login cookie', async () => {
    await request(app).get(`${api}/expense`).expect(401)
    await request(app)
      .post(`${api}/expense`)
      .send(expensePayload)
      .expect(401)
  })

  it('prevents a second user from updating or deleting the first user expense', async () => {
    const owner = await registerAndLogin('expense-owner@example.com')
    const createResponse = await owner
      .post(`${api}/expense`)
      .send(expensePayload)
      .expect(201)
    const expenseId = createResponse.body.expense._id
    const otherUser = await registerAndLogin('other-user@example.com')

    await otherUser
      .put(`${api}/expense/${expenseId}`)
      .send({ ...expensePayload, amount: 1, category: 'Bills' })
      .expect(404)
    await otherUser.delete(`${api}/expense/${expenseId}`).expect(404)

    const ownerExpenses = await owner.get(`${api}/expense`).expect(200)
    expect(ownerExpenses.body.expenses).toHaveLength(1)
    expect(ownerExpenses.body.expenses[0]).toMatchObject({
      _id: expenseId,
      amount: expensePayload.amount,
      category: expensePayload.category,
    })
  })

  it('returns the selected month total and category breakdown', async () => {
    const agent = await registerAndLogin('summary@example.com')
    await agent.post(`${api}/expense`).send({
      ...expensePayload,
      amount: 10,
      date: '2026-12-01',
    }).expect(201)
    await agent.post(`${api}/expense`).send({
      ...expensePayload,
      amount: 3.25,
      date: '2026-12-02',
    }).expect(201)
    await agent.post(`${api}/expense`).send({
      ...expensePayload,
      amount: 5,
      category: 'Transport',
      date: '2026-12-30',
    }).expect(201)
    await agent.post(`${api}/expense`).send({
      ...expensePayload,
      amount: 100,
      date: '2027-01-01',
    }).expect(201)

    const response = await agent
      .get(`${api}/expense/summary`)
      .query({ month: '2026-12' })
      .expect(200)

    expect(response.body.total).toBe(18.25)
    expect(response.body.byCategory).toEqual([
      { category: 'Food', total: 13.25, count: 2 },
      { category: 'Transport', total: 5, count: 1 },
    ])
  })
})
