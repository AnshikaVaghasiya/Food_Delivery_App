import { getDB } from '../config/connect.js';

export class FoodItem {
    static async create(foodData) {
        const db = getDB();
        const { restaurant_id, name, description, price, category, image_url } = foodData;
        
        const [result] = await db.execute(
            'INSERT INTO food_items (restaurant_id, name, description, price, category, image_url) VALUES (?, ?, ?, ?, ?, ?)',
            [restaurant_id, name, description, price, category, image_url]
        );
        
        return { id: result.insertId, ...foodData };
    }

    static async findById(id) {
        const db = getDB();
        const [items] = await db.execute('SELECT * FROM food_items WHERE id = ?', [id]);
        return items[0] || null;
    }

    static async getByRestaurant(restaurantId, status = 'available') {
        const db = getDB();
        const [items] = await db.execute(
            'SELECT * FROM food_items WHERE restaurant_id = ? AND status = ? ORDER BY created_at DESC',
            [restaurantId, status]
        );
        return items;
    }

    static async getAll() {
        const db = getDB();
        const [items] = await db.execute(`
            SELECT f.*, r.name as restaurant_name 
            FROM food_items f 
            JOIN restaurants r ON f.restaurant_id = r.id 
            ORDER BY f.created_at DESC
        `);
        return items;
    }

    static async update(id, updateData) {
        const db = getDB();
        const { name, description, price, category, image_url, status } = updateData;
        
        await db.execute(
            'UPDATE food_items SET name = ?, description = ?, price = ?, category = ?, image_url = ?, status = ? WHERE id = ?',
            [name, description, price, category, image_url, status, id]
        );
        
        return true;
    }

    static async delete(id) {
        const db = getDB();
        await db.execute('DELETE FROM food_items WHERE id = ?', [id]);
        return true;
    }

    static async updateStatus(id, status) {
        const db = getDB();
        await db.execute('UPDATE food_items SET status = ? WHERE id = ?', [status, id]);
        return true;
    }
}
