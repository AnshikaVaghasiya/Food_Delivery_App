import { verifyAdmin } from '../middleware/auth.js';
import { getDB } from '../config/connect.js';

export const adminRoutes = async (fastify) => {
    fastify.get('/dashboard/stats', { preHandler: [verifyAdmin] }, async () => {
        const db = getDB();
        
        const [restaurants] = await db.execute('SELECT COUNT(*) as count FROM restaurants WHERE status = "active"');
        const [users] = await db.execute('SELECT COUNT(*) as count FROM users WHERE role = "user"');
        const [orders] = await db.execute('SELECT COUNT(*) as count FROM orders');
        const [revenue] = await db.execute('SELECT SUM(total_amount) as total FROM orders WHERE status = "delivered"');
        
        return {
            restaurants: restaurants[0].count,
            users: users[0].count,
            orders: orders[0].count,
            revenue: revenue[0].total || 0
        };
    });
};
