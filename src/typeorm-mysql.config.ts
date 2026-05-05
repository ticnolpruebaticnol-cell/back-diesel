import { TypeOrmModule } from '@nestjs/typeorm';
import { Inventario } from './inventario.entity';

export const TypeOrmMySQLConfig = TypeOrmModule.forRoot({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root', // Cambia si usaste otro usuario
  password: 'root-5', // Cambia por tu contraseña real
  database: 'diesel_db',
  entities: [Inventario],
  synchronize: true, // Solo para desarrollo
});
