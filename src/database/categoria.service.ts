import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categoria } from '../categoria.entity';

@Injectable()
export class CategoriaService {
  constructor(
    @InjectRepository(Categoria)
    private categoriaRepo: Repository<Categoria>,
  ) {}

  create(data: Partial<Categoria>) {
    return this.categoriaRepo.save(data);
  }

  findAll() {
    return this.categoriaRepo.find();
  }

  findOne(id: number) {
    return this.categoriaRepo.findOneBy({ id });
  }

  update(id: number, data: Partial<Categoria>) {
    return this.categoriaRepo.update(id, data);
  }

  remove(id: number) {
    return this.categoriaRepo.delete(id);
  }
}
