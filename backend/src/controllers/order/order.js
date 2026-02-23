import { getDB } from '../../config/connect.js';

export const createOrder = async (request, reply) => {
    try {
        console.log('🔐 User from token:', request.user);
        console.log('📦 Request body:', request.body);
        // 🔥 TAKE USER ID FROM TOKEN ONLY
        const userId = request.user.id;

        const { restaurant_id, total_amount, items, delivery_address } = request.body;
        console.log('👤 User ID:', userId);
        console.log('🏪 Restaurant ID:', restaurant_id);
        console.log('💰 Total:', total_amount);
        console.log('📋 Items:', items);
        
        if (!userId) {
            return reply.code(401).send({ error: 'User not authenticated' });
        }
        
        if (!restaurant_id || !total_amount || !items || !Array.isArray(items)) {
            return reply.code(400).send({ error: 'Missing required order data' });
        }
        const db = getDB();

        const [orderResult] = await db.execute(
            'INSERT INTO orders (user_id, restaurant_id, total_amount, delivery_address) VALUES (?, ?, ?, ?)',
            [userId, restaurant_id, total_amount, delivery_address]
        );

        const orderId = orderResult.insertId;
        console.log('✅ Order created with ID:', orderId);
        for (const item of items) {
            await db.execute(
                'INSERT INTO order_items (order_id, food_item_id, quantity, price) VALUES (?, ?, ?, ?)',
                [orderId, item.id, item.quantity, item.price]
            );
        }

       console.log('✅ Order items added successfully');
        reply.send({ orderId, message: 'Order created successfully' });
    } catch (error) {
        console.error('❌ Create order error:', error);
        reply.code(500).send({ error: 'Failed to create order', details: error.message });
    }
};

export const getAllOrders = async (request, reply) => {
    try {
        const db = getDB();
        const [orders] = await db.execute(`
            SELECT o.*, u.name as user_name, r.name as restaurant_name 
            FROM orders o 
            LEFT JOIN users u ON o.user_id = u.id 
            JOIN restaurants r ON o.restaurant_id = r.id 
            ORDER BY o.created_at DESC
        `);
        reply.send(orders);
    } catch (error) {
        reply.code(500).send({error: 'Failed to fetch orders'});
    }
};

export const updateOrderStatus = async (request, reply) => {
    try {
        const {id} = request.params;
        const {status} = request.body;
        const db = getDB();
        
        await db.execute('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
        reply.send({message: 'Order status updated successfully'});
    } catch (error) {
        reply.code(500).send({error: 'Failed to update order status'});
    }
};

export const getOrdersByUser = async (request, reply) => {
    try {
        const userId = request.user.id; // 🔥 FROM TOKEN
        const db = getDB();

        const [orders] = await db.execute(`
            SELECT o.*, r.name as restaurant_name
            FROM orders o
            JOIN restaurants r ON o.restaurant_id = r.id
            WHERE o.user_id = ?
            ORDER BY o.created_at DESC
        `, [userId]);

        reply.send(orders);
    } catch (error) {
        console.error(error);
        reply.code(500).send({ error: 'Failed to fetch user orders' });
    }
};
