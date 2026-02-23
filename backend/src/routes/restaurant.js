import { getAllRestaurants, createRestaurant, updateRestaurant, deleteRestaurant } from '../controllers/restaurant/restaurants.js';
import { verifyAdmin } from '../middleware/auth.js';
import {  validateOrder } from '../middleware/Validation.js';

export const restaurantRoutes = async (fastify) => {
    // Public routes
    fastify.get('/restaurants', getAllRestaurants);
    
    // Admin routes (prefix /api/admin already applied)
    fastify.post('/restaurants', { 
        preHandler: [verifyAdmin, validateOrder] 
    }, createRestaurant);
    
    fastify.put('/restaurants/:id', { 
        preHandler: [verifyAdmin, validateOrder] 
    }, updateRestaurant);
    
    fastify.delete('/restaurants/:id', { 
        preHandler: [verifyAdmin] 
    }, deleteRestaurant);
};
