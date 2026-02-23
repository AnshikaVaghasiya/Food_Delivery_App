// export const validateRestaurant = (req, reply, done) => {
//     const { name, description } = req.body;
    
//     if (!name || name.trim().length === 0) {
//         return reply.code(400).send({ message: 'Restaurant name is required' });
//     }
    
//     if (name.length > 255) {
//         return reply.code(400).send({ message: 'Restaurant name too long' });
//     }
    
//     done();
// };

// export const validateFoodItem = (req, reply, done) => {
//     const { restaurant_id, name, price, category } = req.body;
    
//     if (!restaurant_id || !name || !price || !category) {
//         return reply.code(400).send({ message: 'All fields are required' });
//     }
    
//     if (price <= 0) {
//         return reply.code(400).send({ message: 'Price must be greater than 0' });
//     }
    
//     if (!['Veg', 'Non-Veg'].includes(category)) {
//         return reply.code(400).send({ message: 'Category must be Veg or Non-Veg' });
//     }
    
//     done();
// };

// export const validateOrder = (req, reply, done) => {
//     const { restaurant_id, total_amount, items } = req.body;
    
//     if (!restaurant_id || !total_amount || !items || !Array.isArray(items)) {
//         return reply.code(400).send({ message: 'Invalid order data' });
//     }
    
//     if (items.length === 0) {
//         return reply.code(400).send({ message: 'Order must contain at least one item' });
//     }
    
//     if (total_amount <= 0) {
//         return reply.code(400).send({ message: 'Total amount must be greater than 0' });
//     }
    
//     done();
// };

// backend/src/middleware/Validation.js
export const validateOrder = (req, reply, done) => {
    console.log('🔍 Validating order data:', req.body);
    
    const { restaurant_id, total_amount, items } = req.body;
    
    console.log('🏪 restaurant_id:', restaurant_id, typeof restaurant_id);
    console.log('💰 total_amount:', total_amount, typeof total_amount);
    console.log('📋 items:', items, Array.isArray(items));
    
    if (!restaurant_id) {
        console.log('❌ Missing restaurant_id');
        return reply.code(400).send({ message: 'Restaurant ID is required' });
    }
    
    if (!total_amount) {
        console.log('❌ Missing total_amount');
        return reply.code(400).send({ message: 'Total amount is required' });
    }
    
    if (!items) {
        console.log('❌ Missing items');
        return reply.code(400).send({ message: 'Items are required' });
    }
    
    if (!Array.isArray(items)) {
        console.log('❌ Items is not an array');
        return reply.code(400).send({ message: 'Items must be an array' });
    }
    
    if (items.length === 0) {
        console.log('❌ Empty items array');
        return reply.code(400).send({ message: 'Order must contain at least one item' });
    }
    
    if (total_amount <= 0) {
        console.log('❌ Invalid total amount');
        return reply.code(400).send({ message: 'Total amount must be greater than 0' });
    }
    
    console.log('✅ Order validation passed');
    done();
};
