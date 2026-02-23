import { getDB } from '../../config/connect.js';

export const getAllRestaurants = async (request, reply) => {
    try {
        const db = getDB();
        const [restaurants] = await db.execute(
            'SELECT * FROM restaurants WHERE status = "active" ORDER BY created_at DESC'
        );
        reply.send(restaurants);
    } catch (error) {
        reply.code(500).send({error: 'Failed to fetch restaurants'});
    }
};

export const createRestaurant = async (request, reply) => {
    try {
        const {name, description, image_url, rating, delivery_time, offer} = request.body;
        if (!name) {
            return reply.code(400).send({error: 'Restaurant name is required'});
        }
        const db = getDB();     
        const [result] = await db.execute(
            'INSERT INTO restaurants (name, description, image_url, rating, delivery_time, offer) VALUES (?, ?, ?, ?, ?, ?)',
            [name, description || null, image_url || null, rating || null , delivery_time || null, offer || null]
        );   
        reply.send({id: result.insertId, message: 'Restaurant created successfully'});
    } catch (error) {
        console.error('Restaurant creation error:', error);
        reply.code(500).send({error: 'Failed to create restaurant', details: error.message});
    }
};

export const updateRestaurant = async (request, reply) => {
    try {
        const {id} = request.params;
        const {name, description, image_url, rating, delivery_time, offer, status} = request.body;
        const db = getDB();
        
        await db.execute(
            'UPDATE restaurants SET name = ?, description = ?, image_url = ?, rating = ?, delivery_time = ?, offer = ?, status = ? WHERE id = ?',
            [name, description, image_url, rating, delivery_time, offer, status, id]
        );
        
        reply.send({message: 'Restaurant updated successfully'});
    } catch (error) {
        reply.code(500).send({error: 'Failed to update restaurant'});
    }
};

export const deleteRestaurant = async (request, reply) => {
    try {
        const {id} = request.params;
        const db = getDB();
        
        await db.execute('DELETE FROM restaurants WHERE id = ?', [id]);
        reply.send({message: 'Restaurant deleted successfully'});
    } catch (error) {
        reply.code(500).send({error: 'Failed to delete restaurant'});
    }
};
