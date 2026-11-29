import { afterEach, beforeEach, expect, test } from 'vitest'
import { buildApp } from '../src/app.js'

let app: ReturnType<typeof buildApp>

beforeEach(() => {
  app = buildApp({ logger: false })
})

afterEach(async () => {
  await app.close()
})

const report = {
  category: 'stop',
  location: 'Waldhof Nord',
  description: 'Broken glass pane at the shelter.',
}

test('should acknowledge a valid report and trim its text', async () => {
  const response = await app.inject({
    method: 'POST',
    url: '/api/reports',
    payload: { ...report, location: ` ${report.location} `, description: ` ${report.description} ` },
  })

  expect(response.statusCode).toBe(200)
  expect(response.json()).toEqual({ received: true, report })
})

test.each([
  ['missing description', { category: report.category, location: report.location }],
  ['non-string location', { ...report, location: 123 }],
])('should reject a report with %s', async (_reason, payload) => {
  const response = await app.inject({ method: 'POST', url: '/api/reports', payload })

  expect(response.statusCode).toBe(400)
  expect(response.json()).not.toHaveProperty('received')
})

test('should reject a whitespace-only description', async () => {
  const response = await app.inject({
    method: 'POST',
    url: '/api/reports',
    payload: { ...report, description: '   ' },
  })

  expect(response.statusCode).toBe(400)
  expect(response.json()).not.toHaveProperty('received')
})
