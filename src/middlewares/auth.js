const authMiddlewares = (req, res, next) => {
    if (!req.headers.authorization) {
        return res.status(401).json({error: 'Token is required'})
    }
    next();
};

export default authMiddlewares;