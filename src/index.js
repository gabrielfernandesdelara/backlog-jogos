import express from "express";
import gamesRouter from './routes/games.js';
import authRouter from './routes/auth.js';
import logger from './middlewares/logger.js';
import authMiddlewares from "./middlewares/auth.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
// Middlewares => porteiro da API
app.use(logger);
app.use('/games', authMiddlewares, gamesRouter);
app.use('/auth', authRouter);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});