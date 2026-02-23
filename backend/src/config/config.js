import 'dotenv/config';

export const PORT = process.env.PORT || 5000;
export const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Simple admin authentication for MySQL
export const authenticate = async (email, password) => {
    // Simple hardcoded admin - you can later connect to MySQL admin table
    if (email === "admin@123" && password === "admin123") {
        return Promise.resolve({ email: email, role: 'admin' });
    }
    return null;
};
