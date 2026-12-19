import jwt from 'jsonwebtoken';

const authMiddlewares = (req, res, next) => {
    if (!req.headers.authorization) {
        return res.status(401).json({error: 'Token is required'})
    }
    const token = req.headers.authorization.split(' ')[1];
    try {
        const data = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch {
        return res.status(401).json({error: 'Invalid token'});
    }
};

export default authMiddlewares;