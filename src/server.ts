import Fastify from 'fastify'
import { handleReport, reportSchema } from './report.js'
import type { ReportInput } from './report.js'

const app = Fastify({
  logger: true,
  ajv: { customOptions: { coerceTypes: false, removeAdditional: false } },
})

app.get('/health', async () => ({ status: 'ok' }))

app.post<{ Body: ReportInput }>('/api/reports', { schema: reportSchema }, handleReport)

const port = Number(process.env.PORT ?? 3001)
await app.listen({ port, host: '127.0.0.1' })
