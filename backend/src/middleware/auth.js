import jwt from 'jsonwebtoken';
import { getDB } from '../config/connect.js';

export const verifyToken = async (req, reply) => {
    try {
        const authHeader = req.headers['authorization'];
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return reply.code(401).send({ message: 'No token provided' });
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Verify user exists in database
        const db = getDB();
        const [users] = await db.execute('SELECT id, email, role, status FROM users WHERE id = ?', [decoded.userId]);
        
        if (users.length === 0) {
            return reply.code(401).send({ message: 'User not found. Please SignUp First.. ' });
        }

        const user = users[0];
        if (user.status === 'blocked') {
            return reply.code(403).send({ message: 'User account is blocked' });
        }

        req.user = { ...decoded, ...user };
        return true;

    } catch (error) {
        if (error.name === 'JsonWebTokenError') {
            return reply.code(401).send({ message: 'Invalid token' });
        }
        if (error.name === 'TokenExpiredError') {
            return reply.code(401).send({ message: 'Token expired' });
        }
        return reply.code(500).send({ message: 'Token verification failed', error: error.message });
    }
};

export const verifyAdmin = async (req, reply) => {
    try {
        // First verify the token
        const tokenValid = await verifyToken(req, reply);
        if (tokenValid !== true) {
            return tokenValid; // Return the error response
        }

        // Check if user is admin
        if (req.user.role !== 'admin') {
            return reply.code(403).send({ message: 'Admin access required' });
        }

        return true;
    } catch (error) {
        return reply.code(500).send({ message: 'Admin verification failed', error: error.message });
    }
};

export const optionalAuth = async (req, reply) => {
    try {
        const authHeader = req.headers['authorization'];
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            // No token provided, but that's okay for optional auth
            req.user = null;
            return true;
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        const db = getDB();
        const [users] = await db.execute('SELECT id, email, role, status FROM users WHERE id = ?', [decoded.userId]);
        
        if (users.length > 0 && users[0].status === 'active') {
            req.user = { ...decoded, ...users[0] };
        } else {
            req.user = null;
        }

        return true;
    } catch (error) {
        // For optional auth, we don't fail on token errors
        req.user = null;
        return true;
    }
};
