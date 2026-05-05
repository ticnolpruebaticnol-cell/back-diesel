
import { Controller, Get, Param, Query } from '@nestjs/common';
import { Between, MoreThanOrEqual, Like } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inventario } from './inventario.entity';

@Controller('inventario')
export class InventarioController {
  constructor(
    @InjectRepository(Inventario)
    private readonly inventarioRepository: Repository<Inventario>,
  ) {}

  @Get()
  async findAll(
    @Query('page') page: number = 1,
    @Query('pageSize') pageSize: number = 20,
    @Query('descripcion') descripcion?: string
  ) {
    console.log('GET /inventario llamado');
    const skip = (Number(page) - 1) * Number(pageSize);
    const take = Number(pageSize);
    const where: any = { Autonumerico: MoreThanOrEqual(3495) };
    if (descripcion) {
      where.Descripcion = Like(`%${descripcion}%`);
    }
    const [result, total] = await this.inventarioRepository.findAndCount({
      where,
      skip,
      take,
    });
    console.log('Resultado find:', result);
    return {
      data: result,
      total,
      page: Number(page),
      pageSize: Number(pageSize),
      totalPages: Math.ceil(total / Number(pageSize)),
    };
  }
  @Get('servicios')
  async findServicios(
    @Query('page') page: number = 1,
    @Query('pageSize') pageSize: number = 20,
    @Query('descripcion') descripcion?: string
  ) {
    console.log('GET /inventario/servicios llamado');
    const skip = (Number(page) - 1) * Number(pageSize);
    const take = Number(pageSize);
    const where: any = { Autonumerico: Between(3080, 3494) };
    if (descripcion) {
      where.Descripcion = Like(`%${descripcion}%`);
    }
    const [result, total] = await this.inventarioRepository.findAndCount({
      where,
      skip,
      take,
    });
    console.log('Resultado find servicios:', result);
    return {
      data: result,
      total,
      page: Number(page),
      pageSize: Number(pageSize),
      totalPages: Math.ceil(total / Number(pageSize)),
    };
  }
  @Get(':id')
  async findOne(@Param('id') id: number) {
    return this.inventarioRepository.findOne({ where: { Autonumerico: id } });
  }
}
