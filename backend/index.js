import 'dotenv/config';
import { connectDB } from './src/config/connect.js';
import fastify from 'fastify';
import { PORT } from './src/config/config.js';
import { registerRoutes } from './src/routes/server.js';

const start = async () => {
    await connectDB();
    const app = fastify({ logger: true });

    // Simple CORS setup (no package needed)
    app.addHook('preHandler', async (request, reply) => {
        reply.header('Access-Control-Allow-Origin', '*');
        reply.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
        reply.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
        
        if (request.method === 'OPTIONS') {
            reply.code(200).send();
        }
    });

    // Register all routes
    await registerRoutes(app);

    app.listen({ port: PORT, host: '0.0.0.0'}, (err, addr) => {
        if (err) {
            console.error(err);
            process.exit(1);
        }
        console.log(`🚀 OrderFood server running on http://localhost:${PORT}`);
        console.log(`📱 API endpoints: http://localhost:${PORT}/api`);
        console.log(`👨💼 Admin: Login with admin123 / admin@123`);
    });
};

start();
