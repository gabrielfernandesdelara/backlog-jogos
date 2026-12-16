const logger = (req, res, next) => {
    const time = new Date().toLocaleTimeString('pt-BR');
    console.log(`${time} ${req.method} ${req.url}`);
    next();
};

export default logger;