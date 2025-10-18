const Fastify = require('fastify');
const fastify = Fastify({ logger: true });

// Importar el plugin de CORS compatible con Fastify v4
const fastifyCors = require('@fastify/cors');

// Registrar el plugin de CORS
fastify.register(fastifyCors, {
  origin: '*', // permite solicitudes desde cualquier dominio
});

// Ruta raíz
fastify.get('/', async (request, reply) => {
  return { message: 'Bienvenido al backend!' };
});

// Ruta de ejemplo
fastify.get('/api/hello', async (request, reply) => {
  return { message: 'Hola desde Fastify!' };
});

// Iniciar el servidor
const start = async () => {
  try {
    const port = process.env.PORT || 3001;
    await fastify.listen({ port, host: '0.0.0.0' });
    fastify.log.info(`🚀 Servidor escuchando en http://localhost:${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
