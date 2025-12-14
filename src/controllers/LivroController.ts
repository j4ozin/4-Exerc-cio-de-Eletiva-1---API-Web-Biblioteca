import { Request, Response } from 'express';
import { LivroRepository } from '../repositories/LivroRepository';
import { Livro } from '../entities/Livro';

export class LivroController {
  private livroRepository: LivroRepository;

  constructor() {
    this.livroRepository = new LivroRepository();
  }

  // POST /api/livros - Cadastra um novo livro
  async create(req: Request, res: Response): Promise<Response> {
    try {
      const { titulo, autor, isbn, anoPublicacao, disponivel } = req.body;

      // Validações
      if (!titulo || !autor || !isbn || !anoPublicacao) {
        return res.status(400).json({
          error: 'Campos obrigatórios: titulo, autor, isbn, anoPublicacao',
        });
      }

      // Validar ISBN único
      const livroExistente = await this.livroRepository.findByIsbn(isbn);
      if (livroExistente) {
        return res.status(400).json({
          error: 'Já existe um livro cadastrado com este ISBN',
        });
      }

      // Validar ano de publicação
      const anoAtual = new Date().getFullYear();
      if (anoPublicacao < 1000 || anoPublicacao > anoAtual) {
        return res.status(400).json({
          error: `Ano de publicação inválido. Deve estar entre 1000 e ${anoAtual}`,
        });
      }

      const livro = new Livro();
      livro.titulo = titulo;
      livro.autor = autor;
      livro.isbn = isbn;
      livro.anoPublicacao = anoPublicacao;
      livro.disponivel = disponivel !== undefined ? disponivel : true;

      const livroSalvo = await this.livroRepository.create(livro);

      return res.status(201).json(livroSalvo);
    } catch (error) {
      console.error('Erro ao criar livro:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  // GET /api/livros - Retorna a lista completa de livros
  async findAll(req: Request, res: Response): Promise<Response> {
    try {
      const livros = await this.livroRepository.findAll();
      return res.status(200).json(livros);
    } catch (error) {
      console.error('Erro ao buscar livros:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  // GET /api/livros/:id - Retorna os detalhes de um livro específico
  async findById(req: Request, res: Response): Promise<Response> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        return res.status(400).json({ error: 'ID inválido' });
      }

      const livro = await this.livroRepository.findById(id);

      if (!livro) {
        return res.status(404).json({ error: 'Livro não encontrado' });
      }

      return res.status(200).json(livro);
    } catch (error) {
      console.error('Erro ao buscar livro:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  // PUT/PATCH /api/livros/:id - Atualiza todas ou parte das informações de um livro
  async update(req: Request, res: Response): Promise<Response> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        return res.status(400).json({ error: 'ID inválido' });
      }

      const livroExistente = await this.livroRepository.findById(id);
      if (!livroExistente) {
        return res.status(404).json({ error: 'Livro não encontrado' });
      }

      const { titulo, autor, isbn, anoPublicacao, disponivel } = req.body;

      // Se ISBN for fornecido, validar se não está sendo usado por outro livro
      if (isbn && isbn !== livroExistente.isbn) {
        const livroComIsbn = await this.livroRepository.findByIsbn(isbn);
        if (livroComIsbn) {
          return res.status(400).json({
            error: 'Já existe um livro cadastrado com este ISBN',
          });
        }
      }

      // Validar ano de publicação se fornecido
      if (anoPublicacao) {
        const anoAtual = new Date().getFullYear();
        if (anoPublicacao < 1000 || anoPublicacao > anoAtual) {
          return res.status(400).json({
            error: `Ano de publicação inválido. Deve estar entre 1000 e ${anoAtual}`,
          });
        }
      }

      const dadosAtualizacao: Partial<Livro> = {};
      if (titulo !== undefined) dadosAtualizacao.titulo = titulo;
      if (autor !== undefined) dadosAtualizacao.autor = autor;
      if (isbn !== undefined) dadosAtualizacao.isbn = isbn;
      if (anoPublicacao !== undefined)
        dadosAtualizacao.anoPublicacao = anoPublicacao;
      if (disponivel !== undefined) dadosAtualizacao.disponivel = disponivel;

      const livroAtualizado = await this.livroRepository.update(
        id,
        dadosAtualizacao
      );

      return res.status(200).json(livroAtualizado);
    } catch (error) {
      console.error('Erro ao atualizar livro:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  // DELETE /api/livros/:id - Remove um livro do sistema
  async delete(req: Request, res: Response): Promise<Response> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        return res.status(400).json({ error: 'ID inválido' });
      }

      const livro = await this.livroRepository.findById(id);
      if (!livro) {
        return res.status(404).json({ error: 'Livro não encontrado' });
      }

      await this.livroRepository.delete(id);

      return res.status(204).send();
    } catch (error) {
      console.error('Erro ao deletar livro:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }
}
