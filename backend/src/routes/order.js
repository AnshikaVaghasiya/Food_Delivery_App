import { 
    createOrder, 
    getAllOrders, 
    updateOrderStatus, 
    getOrdersByUser 
} from '../controllers/order/order.js';
import { verifyToken, verifyAdmin } from '../middleware/auth.js';
import { validateOrder } from '../middleware/Validation.js';

export const orderRoutes = async (fastify) => {
    // User routes
    fastify.post('/orders', { 
        preHandler: [verifyToken, validateOrder] 
    }, createOrder);
    
    fastify.get('/orders/user', { 
        preHandler: [verifyToken] 
    }, getOrdersByUser);
    
    // Admin routes prefix /api/admin 
    fastify.get('/orders', { 
        preHandler: [verifyAdmin] 
    }, getAllOrders);
    
    fastify.put('/orders/:id/status', { 
        preHandler: [verifyAdmin] 
    }, updateOrderStatus);
};
