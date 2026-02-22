const jwt = require('jsonwebtoken');
const JWT_SECRET = 'mySecretKey';

const generateToken = (user) => {
    const payload = {
        id: user._id,
        email: user.email,
    };
    console.log("Generating token for payload:", payload);

    return jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
}
const verifyToken = (req,res,next) => {
    try {
          const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Unauthorized: No token provided' });
        }
        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded; // Store payload in request
        next();

    } catch (error) {
        res.status(401).json({ message: 'Unauthorized: Invalid token' });
    }
}



module.exports = {
    generateToken,
    verifyToken
}
