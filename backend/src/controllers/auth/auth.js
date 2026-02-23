import { getDB } from '../../config/connect.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const generateToken = (user) => {
    const accessToken = jwt.sign(
        {userId: user.id, role: user.role},
        process.env.JWT_SECRET,
        {expiresIn: '1d'}
    );

    const refreshToken = jwt.sign(
        {userId: user.id, role: user.role},
        process.env.JWT_SECRET,
        {expiresIn: '7d'}
    );
    return {accessToken, refreshToken};
};

export const loginCustomer = async (req, reply) => {
    try {
        console.log('📱 Customer login attempt:', req.body);
        const {name, email, password, phone} = req.body;
        
        if (!name || !email || !password || !phone) {
            console.log('❌ Missing required fields');
            return reply.code(400).send({
                message: "Name, email, password, and phone are required"
            });
        }
        
        const db = getDB();
        let [customers] = await db.execute('SELECT * FROM users WHERE phone = ? OR email = ?', [phone, email]);
        let customer = customers[0];
        
        if (!customer) {
            const hashedPassword = await bcrypt.hash(password, 10);
            const [result] = await db.execute(
                'INSERT INTO users (name, email, password, phone, role, status) VALUES (?, ?, ?, ?, ?, ?)',
                [name, email, hashedPassword, phone, 'user', 'active']
            );
            
            [customers] = await db.execute('SELECT * FROM users WHERE id = ?', [result.insertId]);
            customer = customers[0];
            console.log('✅ New customer created:', customer.id);
        } else {
            const isMatch = await bcrypt.compare(password, customer.password);
            if (!isMatch) {
                console.log('❌ Invalid password');
                return reply.code(401).send({message: "Invalid credentials"});
            }
            console.log('✅ Existing customer login:', customer.id);
        }

        const {accessToken, refreshToken} = generateToken(customer);

        return reply.send({
            message: "Login successful",
            accessToken,
            refreshToken,
            customer: {
                id: customer.id,
                name: customer.name,
                email: customer.email,
                phone: customer.phone,
                role: customer.role
            }
        });
    } catch (error) {
        console.error('💥 Customer login error:', error);
        reply.code(500).send({message: "Login failed", error: error.message});
    }
};


export const registerUser = async (req, reply) => {
    try {
        const {name, email, password, phone, role = 'user'} = req.body;
        const db = getDB();
        
        const [existing] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        if (existing.length > 0) {
            return reply.code(400).send({message: "User already exists"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        
        const [result] = await db.execute(
            'INSERT INTO users (name, email, password, phone, role) VALUES (?, ?, ?, ?, ?)',
            [name, email, hashedPassword, phone, role]
        );

        const [users] = await db.execute('SELECT * FROM users WHERE id = ?', [result.insertId]);
        const user = users[0];

        const {accessToken, refreshToken} = generateToken(user);

        return reply.send({
            message: "Registration successful",
            accessToken,
            refreshToken,
            user: {id: user.id, name: user.name, email: user.email, role: user.role}
        });
    } catch (error) {
        reply.code(500).send({message: "Registration failed", error});
    }
};

export const loginUser = async (req, reply) => {
    try {
        const {email, password} = req.body;
        const db = getDB();
        
        const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        const user = users[0];

        if (!user) {
            console.log("User not found:", email)
            return reply.code(404).send({message: "User not found. Please Sign Up"});
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log("Invalid Password for user:", email)
            return reply.code(401).send({message: "Invalid credentials"});
        }
        console.log("Login successful for user:", email)

        const {accessToken, refreshToken} = generateToken(user);

        return reply.send({
            message: "Login successful",
            accessToken,
            refreshToken,
            user: {id: user.id, name: user.name, email: user.email, role: user.role}
        });
    } catch (error) {
        console.error("Error during login:", error);
        reply.code(500).send({message: "Login failed", error});
    }
};

export const logout = async (req, reply) => {
    try {
        return reply.send({
            message: "Logout successful",
            redirectTo: '/login'
        });
    } catch (error) {
        reply.code(500).send({message: "Logout failed", error});
    }
};

