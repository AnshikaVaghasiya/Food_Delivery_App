import { restaurantRoutes } from './restaurant.js';
import { foodRoutes } from './food.js';
import { orderRoutes } from './order.js';
import { authRoutes } from './auth.js';
import { adminRoutes } from './admin.js';

export const registerRoutes = async (fastify) => {
    fastify.get('/', async () => {
        return { message: 'Welcome to OrderFood API', endpoints: '/api' };
    });
    
    fastify.get('/api', async () => {
        return { message: 'OrderFood API', version: '1.0.0', 
            endpoints: ['/api/health', '/api/auth', '/api/restaurants', 
                '/api/menu-items/:restaurantId', '/api/orders', '/api/admin'] };
    });
    
    await fastify.register(authRoutes, { prefix: '/api' });
    await fastify.register(restaurantRoutes, { prefix: '/api' });
    await fastify.register(foodRoutes, { prefix: '/api' });
    await fastify.register(orderRoutes, { prefix: '/api' });
    
    await fastify.register(adminRoutes, { prefix: '/api/admin' });
    await fastify.register(authRoutes, { prefix: '/api/admin' });
    await fastify.register(restaurantRoutes, { prefix: '/api/admin' });
    await fastify.register(foodRoutes, { prefix: '/api/admin' });
    await fastify.register(orderRoutes, { prefix: '/api/admin' });
    
    fastify.get('/api/health', async () => {
        return { status: 'OK', message: 'OrderFood API is running' };
    });
};
