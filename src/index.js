import express from "express";

const app = express();
const port = process.env.PORT || 3000;
let games = [
  { id: 1, name: 'The Legend of Zelda: Breath of the Wild', platform: 'Nintendo Switch', status: 'finished', rating: 9.5, genre: 'action-adventure' },
  { id: 2, name: 'Super Mario Odyssey', platform: 'Nintendo Switch', status: 'to-play', rating: null, genre: 'platform' },
  { id: 3, name: 'Red Dead Redemption 2', platform: 'PlayStation 4', status: 'playing', rating: 9.0, genre: 'action-adventure' }
];

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/games', (req, res) => {
  res.json(games);
});

app.get('/games/:id', (req, res) => {
  const gameId = parseInt(req.params.id);
  const gameFind = games.find(game => game.id === gameId);
  if (gameFind) {
    res.json(gameFind);
  } else {
    res.status(404).json({ error: 'Game not found' });
  }
});

app.post('/games', (req, res) => {
  const maxId = Math.max(0, ...games.map(game => game.id));
  const newId = maxId + 1;
  const newGame = { ...req.body, id: newId };
  games.push(newGame);
  res.status(201).json(newGame);
});

app.patch('/games/:id', (req, res) => {
  const gameId = parseInt(req.params.id);
  const gameFind = games.find(game => game.id === gameId);
  if (!gameFind) {
    return res.status(404).json({error: 'Game not found'})
  };
  Object.assign(gameFind, req.body);
  res.json(gameFind);
});

app.delete('/games/:id', (req, res) => {
  const gameId = parseInt(req.params.id);
  const gameFind = games.find(game => game.id === gameId);
  if (!gameFind) {
    return res.status(404).json({error: 'Game not found'})
  }
  games = games.filter(gameFind => gameFind.id !== gameId);
  res.status(204).end();
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});