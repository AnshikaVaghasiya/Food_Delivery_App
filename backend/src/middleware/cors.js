export const corsMiddleware = async (request, reply) => {
    const origin = request.headers.origin;
    
    // Allow specific origins or all for development
    const allowedOrigins = [
        'http://localhost:3000',
        'http://localhost:8081',
        'http://10.0.2.2:8081'
    ];
    
    if (process.env.NODE_ENV === 'development' || allowedOrigins.includes(origin)) {
        reply.header('Access-Control-Allow-Origin', origin || '*');
    }
    
    reply.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    reply.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    reply.header('Access-Control-Allow-Credentials', 'true');
    
    if (request.method === 'OPTIONS') {
        reply.code(200).send();
    }
};
