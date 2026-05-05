
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { CategoryController } from './category/category.controller';
import { AppService } from './app.service';
import { TypeOrmMySQLConfig } from './typeorm-mysql.config';
import { Inventario } from './inventario.entity';
import { Category } from './category/category.entity';
import { WorldOfficeService } from './database/worldoffice.service';
import { SyncService } from './database/sync.service';
import { CategoryService } from './category/category.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduleModule } from '@nestjs/schedule';

import { InventarioController } from './inventario.controller';

import { Purchase } from './purchase/entities/purchase.entity';
import { PurchaseService } from './purchase/purchase.service';
import { PurchaseController } from './purchase/purchase.controller';
import { PurchaseModule } from './purchase/purchase.module';

@Module({
  imports: [
    TypeOrmMySQLConfig,
    TypeOrmModule.forFeature([Inventario, Category, Purchase]),
    ScheduleModule.forRoot(),
    PurchaseModule,
  ],
  controllers: [AppController, CategoryController, PurchaseController, InventarioController],
  providers: [AppService, WorldOfficeService, SyncService, CategoryService, PurchaseService],
})
export class AppModule {}
