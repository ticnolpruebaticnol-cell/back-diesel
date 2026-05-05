import { Injectable, Logger } from '@nestjs/common';
import * as sql from 'mssql';

@Injectable()
export class WorldOfficeService {
  private pool: sql.ConnectionPool;
  private readonly logger = new Logger(WorldOfficeService.name);

  async connect() {
    if (this.pool) return;
    try {
      this.pool = await sql.connect({
        user: 'wo_cliente',
        password: 'wo_cliente',
        server: 'LENOVO-LA0X1210\\WORLDOFFICE',
        database: 'NEXO01',
        options: {
          encrypt: false,
          trustServerCertificate: true,
        },
      });
      this.logger.log('Conectado a SQL Server WorldOffice');
    } catch (error) {
      this.logger.error('Error conectando a SQL Server', error);
      throw error;
    }
  }

  async getInventario() {
    await this.connect();
    const result = await this.pool.request().query(`
      SELECT * FROM dbo.Vista_Tabla_Inventarios
    `);
    return result.recordset;
  }
}
