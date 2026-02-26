import Fastify from 'fastify'
import { start } from 'node:repl';

const servidor = Fastify();

servidor.get('/usuarios+', () => {
    return 'Funcionando'
})

servidor.listen({
    port: 3000
})
