import { getDB } from '../config/connect.js';

export class Order {
    static async create(orderData) {
        const db = getDB();
        const { user_id, restaurant_id, total_amount, delivery_address, items } = orderData;
        
        // Start transaction
        await db.beginTransaction();
        
        try {
            // Create order
            const [orderResult] = await db.execute(
                'INSERT INTO orders (user_id, restaurant_id, total_amount, delivery_address) VALUES (?, ?, ?, ?)',
                [user_id, restaurant_id, total_amount, delivery_address]
            );
            
            const orderId = orderResult.insertId;
            
            // Add order items
            for (const item of items) {
                await db.execute(
                    'INSERT INTO order_items (order_id, food_item_id, quantity, price) VALUES (?, ?, ?, ?)',
                    [orderId, item.id, item.quantity, item.price]
                );
            }
            
            await db.commit();
            return { id: orderId, ...orderData };
        } catch (error) {
            await db.rollback();
            throw error;
        }
    }

    static async findById(id) {
        const db = getDB();
        const [orders] = await db.execute(`
            SELECT o.*, u.name as user_name, r.name as restaurant_name 
            FROM orders o 
            LEFT JOIN users u ON o.user_id = u.id 
            JOIN restaurants r ON o.restaurant_id = r.id 
            WHERE o.id = ?
        `, [id]);
        
        if (orders.length === 0) return null;
        
        // Get order items
        const [items] = await db.execute(`
            SELECT oi.*, f.name as food_name 
            FROM order_items oi 
            JOIN food_items f ON oi.food_item_id = f.id 
            WHERE oi.order_id = ?
        `, [id]);
        
        return { ...orders[0], items };
    }

    static async getAll() {
        const db = getDB();
        const [orders] = await db.execute(`
            SELECT o.*, u.name as user_name, r.name as restaurant_name 
            FROM orders o 
            LEFT JOIN users u ON o.user_id = u.id 
            JOIN restaurants r ON o.restaurant_id = r.id 
            ORDER BY o.created_at DESC
        `);
        return orders;
    }

    static async getByUser(userId) {
        const db = getDB();
        const [orders] = await db.execute(`
            SELECT o.*, r.name as restaurant_name 
            FROM orders o 
            JOIN restaurants r ON o.restaurant_id = r.id 
            WHERE o.user_id = ? 
            ORDER BY o.created_at DESC
        `, [userId]);
        return orders;
    }

    static async updateStatus(id, status) {
        const db = getDB();
        await db.execute('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
        return true;
    }

    static async getStats() {
        const db = getDB();
        
        const [totalOrders] = await db.execute('SELECT COUNT(*) as count FROM orders');
        const [totalRevenue] = await db.execute('SELECT SUM(total_amount) as total FROM orders WHERE status = "delivered"');
        const [todayOrders] = await db.execute('SELECT COUNT(*) as count FROM orders WHERE DATE(created_at) = CURDATE()');
        
        return {
            totalOrders: totalOrders[0].count,
            totalRevenue: totalRevenue[0].total || 0,
            todayOrders: todayOrders[0].count
        };
    }
}
