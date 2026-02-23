import { getDB } from '../../config/connect.js';

export const getMenuItemsByRestaurant = async (request, reply) => {
    try {
        const {restaurantId} = request.params;
        const db = getDB();
        
        const [items] = await db.execute(
            'SELECT * FROM food_items WHERE restaurant_id = ? AND status = "available"',
            [restaurantId]
        );
        reply.send(items);
    } catch (error) {
        reply.code(500).send({error: 'Failed to fetch menu items'});
    }
};

export const createMenuItem = async (request, reply) => {
    try {
        const {restaurant_id, name, description, price, category, image_url} = request.body;
        const db = getDB();
        
        const [result] = await db.execute(
            'INSERT INTO food_items (restaurant_id, name, description, price, category, image_url) VALUES (?, ?, ?, ?, ?, ?)',
            [restaurant_id, name, description, price, category, image_url]
        );
        
        reply.send({id: result.insertId, message: 'Menu item created successfully'});
    } catch (error) {
        reply.code(500).send({error: 'Failed to create menu item'});
    }
};

export const updateMenuItem = async (request, reply) => {
    try {
        const {id} = request.params;
        const {name, description, price, category, image_url, status} = request.body;
        const db = getDB();
        
        await db.execute(
            'UPDATE food_items SET name = ?, description = ?, price = ?, category = ?, image_url = ?, status = ? WHERE id = ?',
            [name, description, price, category, image_url, status, id]
        );
        
        reply.send({message: 'Menu item updated successfully'});
    } catch (error) {
        reply.code(500).send({error: 'Failed to update menu item'});
    }
};

export const deleteMenuItem = async (request, reply) => {
    try {
        const {id} = request.params;
        const db = getDB();
        
        await db.execute('DELETE FROM food_items WHERE id = ?', [id]);
        reply.send({message: 'Menu item deleted successfully'});
    } catch (error) {
        reply.code(500).send({error: 'Failed to delete menu item'});
    }
};

export const getAllFoodItems = async (request, reply) => {
    try {
        const db = getDB();
        const [items] = await db.execute(`
            SELECT f.*, r.name as restaurant_name 
            FROM food_items f 
            JOIN restaurants r ON f.restaurant_id = r.id 
            ORDER BY f.created_at DESC
        `);
        reply.send(items);
    } catch (error) {
        reply.code(500).send({error: 'Failed to fetch food items'});
    }
};
