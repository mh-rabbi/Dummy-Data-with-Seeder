import { Injectable } from '@nestjs/common';
import { Seeder } from 'nestjs-seeder';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from '../entities/product.entity';
import { faker } from '@faker-js/faker';

@Injectable()
export class ProductSeeder implements Seeder {
    constructor(
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
    ) { }

    async seed(): Promise<any> {
        const products = Array.from({ length: 10000 }).map(() => ({
            productName: faker.commerce.productName(),
            productQuantity: faker.number.int({ min: 1, max: 100 }),
            price: parseFloat(faker.commerce.price()),
        }));

        const chunkSize = 1000;
        for (let i = 0; i < products.length; i += chunkSize) {
            await this.productRepository
                .createQueryBuilder()
                .insert()
                .into(Product)
                .values(products.slice(i, i + chunkSize))
                .execute();
        }
    }

    async drop(): Promise<any> {
        return this.productRepository.createQueryBuilder().delete().from(Product).execute();
    }
}
