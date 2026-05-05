import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SyncService } from './database/sync.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const syncService = app.get(SyncService);
  await syncService.sync();
  await app.close();
  console.log('Sincronización finalizada.');
}

bootstrap();
