const logger = (req, res, next) => {
    const time = new Date().toLocaleTimeString('pt-BR');
    res.on('finish', () => {
        console.log(`${time} ${req.method} ${req.url} ${res.statusCode}`);
    });
    next();
};

export default logger;