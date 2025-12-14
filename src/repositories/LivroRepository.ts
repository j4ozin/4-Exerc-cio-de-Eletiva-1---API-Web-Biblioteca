import { Repository } from 'typeorm';
import { AppDataSource } from '../database/data-source';
import { Livro } from '../entities/Livro';

export class LivroRepository {
  private repository: Repository<Livro>;

  constructor() {
    this.repository = AppDataSource.getRepository(Livro);
  }

  async create(livro: Livro): Promise<Livro> {
    return await this.repository.save(livro);
  }

  async findAll(): Promise<Livro[]> {
    return await this.repository.find();
  }

  async findById(id: number): Promise<Livro | null> {
    return await this.repository.findOneBy({ id });
  }

  async findByIsbn(isbn: string): Promise<Livro | null> {
    return await this.repository.findOneBy({ isbn });
  }

  async update(id: number, livro: Partial<Livro>): Promise<Livro | null> {
    await this.repository.update(id, livro);
    return await this.findById(id);
  }

  async delete(id: number): Promise<boolean> {
    const result = await this.repository.delete(id);
    return result.affected !== 0;
  }
}
