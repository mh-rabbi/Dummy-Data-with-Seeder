import { seeder } from 'nestjs-seeder';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer } from './entities/customer.entity';
import { Product } from './entities/product.entity';
import { Order } from './entities/order.entity';
import { CustomerSeeder } from './seeders/customer.seeder';
import { ProductSeeder } from './seeders/product.seeder';
import { OrderSeeder } from './seeders/order.seeder';

seeder({
    imports: [
        TypeOrmModule.forRoot({
            type: 'postgres',
            url: 'postgres://testrabbi:Rabbi@1234@localhost:5432/devdb',
            entities: [Customer, Product, Order],
            synchronize: true,
        }),
        TypeOrmModule.forFeature([Customer, Product, Order]),
    ],
}).run([CustomerSeeder, ProductSeeder, OrderSeeder]);
