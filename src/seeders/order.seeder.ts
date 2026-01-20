import { Injectable } from '@nestjs/common';
import { Seeder } from 'nestjs-seeder';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Order } from '../entities/order.entity';
import { Customer } from '../entities/customer.entity';
import { Product } from '../entities/product.entity';
import { faker } from '@faker-js/faker';

@Injectable()
export class OrderSeeder implements Seeder {
    constructor(
        @InjectRepository(Order)
        private readonly orderRepository: Repository<Order>,
        @InjectRepository(Customer)
        private readonly customerRepository: Repository<Customer>,
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
        private readonly dataSource: DataSource,
    ) { }

    async seed(): Promise<any> {
        const customers = await this.customerRepository.find({ select: ['id'] });
        const products = await this.productRepository.find({ select: ['id'] });

        if (customers.length === 0 || products.length === 0) return;

        const orderCount = 10000;
        const ordersBatch: any[] = [];
        const chunkSize = 1000;

        for (let i = 0; i < orderCount; i++) {
            ordersBatch.push({
                orderTime: faker.date.recent(),
                orderDate: faker.date.past(),
                customer: customers[Math.floor(Math.random() * customers.length)],
            });

            if (ordersBatch.length === chunkSize || i === orderCount - 1) {
                const result = await this.orderRepository
                    .createQueryBuilder()
                    .insert()
                    .into(Order)
                    .values(ordersBatch)
                    .execute();

                const insertedIds = result.identifiers.map((id) => id.id);
                const joinTableValues: any[] = [];

                for (const orderId of insertedIds) {
                    const randomProductCount = faker.number.int({ min: 1, max: 5 });
                    const selectedProductIds = new Set<number>();

                    while (selectedProductIds.size < randomProductCount) {
                        selectedProductIds.add(products[Math.floor(Math.random() * products.length)].id);
                    }

                    for (const productId of selectedProductIds) {
                        joinTableValues.push({
                            orderId: orderId,
                            productId: productId,
                        });
                    }
                }

                if (joinTableValues.length > 0) {
                    await this.dataSource
                        .createQueryBuilder()
                        .insert()
                        .into('order_products_product')
                        .values(joinTableValues)
                        .execute();
                }

                ordersBatch.length = 0;
            }
        }
    }

    async drop(): Promise<any> {
        await this.dataSource.query('DELETE FROM order_products_product');
        return this.orderRepository.createQueryBuilder().delete().from(Order).execute();
    }
}
