import { getDB } from '../config/connect.js';

export class Restaurant {
    static async create(restaurantData) {
        const db = getDB();
        const { name, description, image_url, rating, delivery_time, offer } = restaurantData;
        
        const [result] = await db.execute(
            'INSERT INTO restaurants (name, description, image_url, rating, delivery_time, offer) VALUES (?, ?, ?, ?, ?)',
            [name, description, image_url, rating, delivery_time, offer]
        );
        
        return { id: result.insertId, ...restaurantData };
    }

    static async findById(id) {
        const db = getDB();
        const [restaurants] = await db.execute('SELECT * FROM restaurants WHERE id = ?', [id]);
        return restaurants[0] || null;
    }

    static async getAll(status = 'active') {
        const db = getDB();
        const [restaurants] = await db.execute('SELECT * FROM restaurants WHERE status = ? ORDER BY created_at DESC', [status]);
        return restaurants;
    }

    static async update(id, updateData) {
        const db = getDB();
        const { name, description, image_url, rating, delivery_time, offer, status } = updateData;
        
        await db.execute(
            'UPDATE restaurants SET name = ?, description = ?, image_url = ?, rating = ?, delivery_time = ?, offer = ?, status = ? WHERE id = ?',
            [name, description, image_url, rating, delivery_time, offer, status, id]
        );
        
        return true;
    }

    static async delete(id) {
        const db = getDB();
        await db.execute('DELETE FROM restaurants WHERE id = ?', [id]);
        return true;
    }

    static async updateRating(id, rating) {
        const db = getDB();
        await db.execute('UPDATE restaurants SET rating = ? WHERE id = ?', [rating, id]);
        return true;
    }
}
