import { Router } from 'express';
import { LivroController } from '../controllers/LivroController';

const router = Router();
const livroController = new LivroController();

// Rotas CRUD para Livros
router.post('/livros', (req, res) => livroController.create(req, res));
router.get('/livros', (req, res) => livroController.findAll(req, res));
router.get('/livros/:id', (req, res) => livroController.findById(req, res));
router.put('/livros/:id', (req, res) => livroController.update(req, res));
router.patch('/livros/:id', (req, res) => livroController.update(req, res));
router.delete('/livros/:id', (req, res) => livroController.delete(req, res));

export default router;
