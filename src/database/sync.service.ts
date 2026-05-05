import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inventario } from '../inventario.entity';
import { WorldOfficeService } from './worldoffice.service';


@Injectable()
export class SyncService {
  private readonly logger = new Logger(SyncService.name);
  constructor(
    private worldOffice: WorldOfficeService,
    @InjectRepository(Inventario)
    private inventarioRepo: Repository<Inventario>,
  ) {}

  async sync() {
    // Obtener datos desde SQL Server
    const data = await this.worldOffice.getInventario();
    console.log(`Registros recibidos de SQL Server: ${data?.length}`);
    if (!data) return;

    let insertados = 0;
    let actualizados = 0;
    let eliminados = 0;

    for (const item of data) {
      // Mapeo explícito de campos principales (ajusta según tu entidad)
      const inventario = new Inventario();
      inventario.Autonumerico = item.Autonumerico;
      inventario.Codigo_Producto = item.Codigo_Producto;
      inventario.Descripción = item['Descripción'];
      inventario.Descripcion = item.Descripcion;
      inventario.Maximo_Permitido = item.Maximo_Permitido;
      inventario.Minimo_Permitido = item.Minimo_Permitido;
      inventario.Punto_de_Reorden = item.Punto_de_Reorden;
      inventario.Unidad_de_Medida = item.Unidad_de_Medida;
      inventario.Precio1 = item.Precio1;
      // ...agrega aquí el resto de campos según tu entidad...

      // Buscar si ya existe
      const existente = await this.inventarioRepo.findOne({ where: { Autonumerico: item.Autonumerico } });
      if (existente) {
        await this.inventarioRepo.save({ ...existente, ...inventario });
        actualizados++;
      } else {
        await this.inventarioRepo.save(inventario);
        insertados++;
      }
    }

    // Manejo de eliminaciones: borrar los que ya no existen en SQL Server
    const idsRemotos = data.map((i) => i.Autonumerico);
    const eliminadosResult = await this.inventarioRepo
      .createQueryBuilder()
      .delete()
      .where('Autonumerico NOT IN (:...ids)', { ids: idsRemotos })
      .execute();
    eliminados = eliminadosResult.affected || 0;

    this.logger.log(`Sincronización finalizada. Insertados: ${insertados}, Actualizados: ${actualizados}, Eliminados: ${eliminados}`);
  }

  // Cron job: ejecuta la sincronización cada 1 minuto
  @Cron('* * * * *')
  async handleCron() {
    this.logger.log('Ejecutando sincronización automática por cron...');
    await this.sync();
  }
  }
