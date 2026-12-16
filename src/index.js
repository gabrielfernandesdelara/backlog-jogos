import express from "express";
import gamesRouter from './routes/games.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
// Middlewares => porteiro da API
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});
app.use('/games', gamesRouter);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});