import { loginCustomer, registerUser, loginUser, logout } from '../controllers/auth/auth.js';
import { getAllUsers, updateUserStatus, getUserStats } from '../controllers/tracking/user.js';
import { verifyToken, verifyAdmin } from '../middleware/auth.js';

export const authRoutes = async (fastify) => {
    // Public routes
    fastify.post('/auth/register', registerUser);
    fastify.post('/auth/login', loginUser);
    fastify.post('/auth/logout', { preHandler: [verifyToken] }, logout);;
    fastify.post('/auth/customer/login', loginCustomer);
    
    // Protected routes
    fastify.get('/auth/profile', { preHandler: [verifyToken] }, async (req, reply) => {
        reply.send({ user: req.user });
    });
    
    // Admin routes (prefix /api/admin already applied)
    fastify.get('/users', { preHandler: [verifyAdmin] }, getAllUsers);
    fastify.put('/users/:id/status', { preHandler: [verifyAdmin] }, updateUserStatus);
    fastify.get('/users/stats', { preHandler: [verifyAdmin] }, getUserStats);
};
