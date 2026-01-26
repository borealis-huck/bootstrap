import { defineConfig } from '@nmp-js/huck/config'

export default defineConfig({
  local: {
    home: {
      '/home': '/foo?adId=102',
    },
  },
  async setup({ server }) {
    // Set up your Fastify server here!
    server.get('/foo', async (req, reply) => {
      reply.send({ hello: 'world', adId: req.query?.adId })
    })
  }
})
