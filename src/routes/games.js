import { Router } from "express";

const router = Router();
const validStatus = ['to-play', 'finished', 'playing'];
let games = [
  { id: 1, name: 'The Legend of Zelda: Breath of the Wild', platform: 'Nintendo Switch', status: 'finished', rating: 9.5, genre: 'action-adventure' },
  { id: 2, name: 'Super Mario Odyssey', platform: 'Nintendo Switch', status: 'to-play', rating: null, genre: 'platform' },
  { id: 3, name: 'Red Dead Redemption 2', platform: 'PlayStation 4', status: 'playing', rating: 9.0, genre: 'action-adventure' }
];

router.get('/', (req, res) => {
  res.json(games);
});

router.get('/:id', (req, res) => {
  const gameId = parseInt(req.params.id);
  if (Number.isNaN(gameId)){
    return res.status(400).json({error: 'Invalid ID'});
  }
  const gameFind = games.find(game => game.id === gameId);
  if (gameFind) {
    res.json(gameFind);
  } else {
    res.status(404).json({ error: 'Game not found' });
  }
});

router.post('/', (req, res) => {
  if (!req.body.name) {
    return res.status(400).json({error: 'Name is required'});
  }
  if (req.body.status !== undefined && !validStatus.includes(req.body.status)){
    return res.status(400).json({error: 'Invalid status'});
  }
  const maxId = Math.max(0, ...games.map(game => game.id));
  const newId = maxId + 1;
  const newGame = { ...req.body, id: newId };
  games.push(newGame);
  res.status(201).json(newGame);
});

router.patch('/:id', (req, res) => {
  const gameId = parseInt(req.params.id);
  if (Number.isNaN(gameId)){
    return res.status(400).json({error: 'Invalid ID'});
  }
  const gameFind = games.find(game => game.id === gameId);
  if (!gameFind) {
    return res.status(404).json({error: 'Game not found'})
  };
  Object.assign(gameFind, req.body);
  res.json(gameFind);
});

router.delete('/:id', (req, res) => {
  const gameId = parseInt(req.params.id);
  if (Number.isNaN(gameId)){
    return res.status(400).json({error: 'Invalid ID'});
  }
  const gameFind = games.find(game => game.id === gameId);
  if (!gameFind) {
    return res.status(404).json({error: 'Game not found'})
  }
  games = games.filter(gameFind => gameFind.id !== gameId);
  res.status(204).end();
});

export default router;