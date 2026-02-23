import { getDB } from '../config/connect.js';
import bcrypt from 'bcryptjs';

export class User {
    static async create(userData) {
        const db = getDB();
        const { name, email, password, phone, role = 'user' } = userData;
        
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const [result] = await db.execute(
            'INSERT INTO users (name, email, password, phone, role) VALUES (?, ?, ?, ?, ?)',
            [name, email, hashedPassword, phone, role]
        );
        
        return { id: result.insertId, ...userData, password: undefined };
    }

    static async findById(id) {
        const db = getDB();
        const [users] = await db.execute('SELECT * FROM users WHERE id = ?', [id]);
        return users[0] || null;
    }

    static async findByEmail(email) {
        const db = getDB();
        const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        return users[0] || null;
    }

    static async findByPhone(phone) {
        const db = getDB();
        const [users] = await db.execute('SELECT * FROM users WHERE phone = ?', [phone]);
        return users[0] || null;
    }

    static async updateStatus(id, status) {
        const db = getDB();
        await db.execute('UPDATE users SET status = ? WHERE id = ?', [status, id]);
        return true;
    }

    static async getAll(role = 'user') {
        const db = getDB();
        const [users] = await db.execute('SELECT id, name, email, phone, role, status, created_at FROM users WHERE role = ?', [role]);
        return users;
    }

    static async validatePassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }
}