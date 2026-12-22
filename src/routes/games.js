import { Router } from "express";
import db from '../database.js';

const router = Router();
const validStatus = ['to-play', 'finished', 'playing'];

// GET /games
// Retorna 200 e o acesso do Json com toda a lista de jogos ou só os do status especifico
router.get('/', (req, res) => {
  // query = como você quer o caminho
  const { status } = req.query;
  if (status) {
    return res.json(db.prepare('SELECT * FROM games WHERE status = ?').all(status));
  }
  res.json(db.prepare('SELECT * FROM games').all());
});

// GET /games/:id
// Recebe a solicitação de acessar um ID especifico do backlog 
// Retorna 200 com o Json do game encontrado
// Retorna 404 se não existe o ID
// Retorna 400 se receber letras em vez de número
router.get('/:id', (req, res) => {
  const gameId = parseInt(req.params.id);
  if (!/^[0-9]+$/.test(req.params.id)){
    return res.status(400).json({error: 'Invalid ID'});
  }
  // Procura o ID em games no db e compara com o gameID
  const gameFind = db.prepare('SELECT * FROM games WHERE id = ?').get(gameId);
  if (gameFind) {
    res.json(gameFind);
  } else {
    res.status(404).json({ error: 'Game not found' });
  }
});

// POST /games
// Cadastro de um jogo novo
// Recebe: no corpo todos os dados para criação de um novo jogo: name (obrigatório), plataforma(obrigatório), genero (obrigatório), status (opicional). Um novo ID é gerado pelo AUTOINCREMENT do db
// Retorna 400 para casos onde o request está sem nome, plataforma, genero ou com status invalido
// Retorna 201 para quando o jogo é adicionado
router.post('/', (req, res) => {
  const { name, platform, status, rating, genre } = req.body;
  if (!req.body.name) {
    return res.status(400).json({error: 'Name is required'});
  }
  if (!req.body.platform) {
    return res.status(400).json({error: 'Platform is required'});
  }
  if (!req.body.genre) {
    return res.status(400).json({error: 'Genre is required'});
  }
  // Retorna 400 se o status veio no corpo é diferente de undefined e não está na lista de status
  if (req.body.status !== undefined && !validStatus.includes(req.body.status)){
    return res.status(400).json({error: 'Invalid status'});
  }
  const result = db.prepare('INSERT INTO games (name, platform, status, rating, genre) VALUES (?, ?, ?, ?, ?)').run( name, platform, status ?? null, rating ?? null, genre ?? null);
  const newGame = db.prepare('SELECT * FROM games WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(newGame);
});

// PATCH /games/:id
// Atualiza uma informação existente
// Recebe: o ID na URL e, no corpo, só os campos que quer mudar, ignorando o ID (os outros ficam iguais).
// Retorna 400 se receber letras em vez de número, também quando nome, plataforma e genero vem vazios e quando o status é invalido
// Retorna 404 se não existe o ID
// Retorna 200 quando o jogo é atualizado
router.patch('/:id', (req, res) => {
  const gameId = parseInt(req.params.id);
  if (!/^[0-9]+$/.test(req.params.id)){
    return res.status(400).json({error: 'Invalid ID'});
  }
  // Retorna 400 se o status veio no corpo é diferente de undefined e não está na lista de status
  if (req.body.status !== undefined && !validStatus.includes(req.body.status)) {
    return res.status(400).json({error: 'Invalid status'});
  }
  if (req.body.name !== undefined && !req.body.name) {
    return res.status(400).json({error: 'Name is required'})
  }
  if (req.body.platform !== undefined && !req.body.platform) {
    return res.status(400).json({error: 'Platform is required'})
  }
  if (req.body.genre !== undefined && !req.body.genre) {
    return res.status(400).json({error: 'Genre is required'})
  }
  // Procura o ID em games dentro do db e compara com o gameID
  const gameFind = db.prepare('SELECT * FROM games WHERE id = ?').get(gameId);
  if (!gameFind) {
    return res.status(404).json({error: 'Game not found'})
  };
  // Separa o ID das demais opções de atualização, não deixando o ID ser mudado
  const { id, ...others } = req.body;
  const update = { ...gameFind, ...others };
  db.prepare('UPDATE games SET name = ?, platform = ?, status = ?, rating = ?, genre = ? WHERE id = ?').run(update.name, update.platform, update.status, update.rating, update.genre, gameId);
  const updateSave = db.prepare('SELECT * FROM games WHERE id = ?').get(gameId);
  res.json(updateSave);
});

// DELETE /games/:id
// Recebe: o ID na URL, ao qual vai ser deletado.
// Retorna 400 se receber letras em vez de número
// Retorna 404 se não existir o ID
// Retorna 204 sem corpo quando o jogo é deletado
router.delete('/:id', (req, res) => {
  const gameId = parseInt(req.params.id);
  if (!/^[0-9]+$/.test(req.params.id)){
    return res.status(400).json({error: 'Invalid ID'});
  }
  // Procura o ID em games do db e compara com o gameID
  const gameFind = db.prepare('SELECT * FROM games WHERE id = ?').get(gameId);
  if (!gameFind) {
    return res.status(404).json({error: 'Game not found'})
  }
  // Apaga direto do db
  db.prepare('DELETE FROM games WHERE id = ?').run(gameId);
  res.status(204).end();
});

export default router;