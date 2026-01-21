import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Customer } from './entities/customer.entity';
import { Product } from './entities/product.entity';
import { Order } from './entities/order.entity';
import { Category } from './entities/category.entity';
import { GenericName } from './entities/generic-name.entity';
import { GenericNameSafetyAdvice } from './entities/generic-name-safety-advice.entity';
import { GenericNameFAQ } from './entities/generic-name-faq.entity';
import { Brand } from './entities/brand.entity';
import { Collection } from './entities/collection.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: 'postgres://testrabbi:Rabbi@1234@localhost:5432/devdb',
      entities: [
        Customer, Product, Order,
        Category, GenericName, GenericNameSafetyAdvice, GenericNameFAQ, Brand, Collection
      ],
      synchronize: true, // For development only
    }),
    TypeOrmModule.forFeature([
      Customer, Product, Order,
      Category, GenericName, GenericNameSafetyAdvice, GenericNameFAQ, Brand, Collection
    ]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
