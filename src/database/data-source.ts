import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Livro } from '../entities/Livro';

export const AppDataSource = new DataSource({
  type: 'sqlite',
  database: 'database.sqlite',
  synchronize: true,
  logging: false,
  entities: [Livro],
  subscribers: [],
  migrations: [],
});
