import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Customer } from './entities/customer.entity';
import { Product } from './entities/product.entity';
import { Order } from './entities/order.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: 'postgres://testrabbi:Rabbi@1234@localhost:5432/devdb',
      entities: [Customer, Product, Order],
      synchronize: true, // For development only
    }),
    TypeOrmModule.forFeature([Customer, Product, Order]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
