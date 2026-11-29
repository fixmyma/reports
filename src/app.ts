import Fastify from 'fastify'
import { handleReport, reportSchema } from './report.js'
import type { ReportInput } from './report.js'

export function buildApp({ logger = true } = {}) {
  const app = Fastify({
    logger,
    ajv: { customOptions: { coerceTypes: false, removeAdditional: false } },
  })

  app.get('/health', async () => ({ status: 'ok' }))
  app.post<{ Body: ReportInput }>('/api/reports', { schema: reportSchema }, handleReport)

  return app
}
