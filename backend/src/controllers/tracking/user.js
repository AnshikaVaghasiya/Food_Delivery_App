import { getDB } from '../../config/connect.js';

export const getAllUsers = async (request, reply) => {
    try {
        const db = getDB();
        const [users] = await db.execute(`
            SELECT id, name, email, phone, role, status, created_at,
            (SELECT COUNT(*) FROM orders WHERE user_id = users.id) as order_count
            FROM users 
            WHERE role = 'user' 
            ORDER BY created_at DESC
        `);
        reply.send(users);
    } catch {
        reply.code(500).send({error: 'Failed to fetch users'});
    }
};

export const updateUserStatus = async (request, reply) => {
    try {
        const {id} = request.params;
        const {status} = request.body;
        const db = getDB();
        
        await db.execute('UPDATE users SET status = ? WHERE id = ?', [status, id]);
        reply.send({message: 'User status updated successfully'});
    } catch {
        reply.code(500).send({error: 'Failed to update user status'});
    }
};

export const getUserStats = async (request, reply) => {
    try {
        const db = getDB();
        
        const [totalUsers] = await db.execute('SELECT COUNT(*) as count FROM users WHERE role = "user"');
        const [activeUsers] = await db.execute('SELECT COUNT(*) as count FROM users WHERE role = "user" AND status = "active"');
        const [blockedUsers] = await db.execute('SELECT COUNT(*) as count FROM users WHERE role = "user" AND status = "blocked"');
        
        reply.send({
            total: totalUsers[0].count,
            active: activeUsers[0].count,
            blocked: blockedUsers[0].count
        });
    } catch {
        reply.code(500).send({error: 'Failed to fetch user stats'});
    }
};
