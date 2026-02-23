import { 
    getMenuItemsByRestaurant, 
    createMenuItem, 
    updateMenuItem, 
    deleteMenuItem, 
    getAllFoodItems 
} from '../controllers/product/menuItems.js';
import { verifyAdmin } from '../middleware/auth.js';
import { validateOrder } from '../middleware/Validation.js';

export const foodRoutes = async (fastify) => {
    // Public routes
    fastify.get('/menu-items/:restaurantId', getMenuItemsByRestaurant);
    
    // Admin routes prefix /api/admin 
    fastify.get('/food-items', { preHandler: [verifyAdmin] }, getAllFoodItems);

    fastify.post('/food-items', { 
        preHandler: [verifyAdmin, validateOrder] 
    }, createMenuItem);
    
    fastify.put('/food-items/:id', { 
        preHandler: [verifyAdmin, validateOrder] 
    }, updateMenuItem);
    
    fastify.delete('/food-items/:id', { 
        preHandler: [verifyAdmin] 
    }, deleteMenuItem);
};
