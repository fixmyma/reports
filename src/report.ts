import type { FastifyReply, FastifyRequest } from 'fastify'

export type ReportInput = {
  category: string
  location: string
  description: string
}

export const reportSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['category', 'location', 'description'],
    properties: {
      category: { type: 'string', enum: ['stop', 'street', 'waste', 'other'] },
      location: { type: 'string', maxLength: 160 },
      description: { type: 'string', maxLength: 2000 },
    },
  },
}

export async function handleReport(
  request: FastifyRequest<{ Body: ReportInput }>,
  reply: FastifyReply,
) {
  const report = {
    category: request.body.category,
    location: request.body.location.trim(),
    description: request.body.description.trim(),
  }

  if (report.location.length < 3 || report.description.length < 10) {
    return reply.code(400).send({
      error: 'Location needs at least 3 characters and description at least 10.',
    })
  }


  return { received: true, report }
}
