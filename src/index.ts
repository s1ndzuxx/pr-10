import { Hono } from 'hono'

type Bindings = {
  AI: Ai
  API_KEY: string
}

const app = new Hono<{ Bindings: Bindings }>()


app.use('/ai', async (c, next) => {
  const apiKey = c.req.header('x-api-key')

  if (!apiKey || apiKey !== c.env.API_KEY) {
    return c.json({ error: 'Unauthorized' }, 401)
  }

  await next()
})


app.get('/', (c) => {
  return c.text('API is running')
})


app.get('/ai', async (c) => {
  const prompt = 'Explain what Cloudflare Workers AI is in simple words.'

  const result = await c.env.AI.run(
    '@cf/meta/llama-3-8b-instruct',
    {
      messages: [{ role: 'user', content: prompt }]
    }
  )

  return c.json(result)
})

export default app
