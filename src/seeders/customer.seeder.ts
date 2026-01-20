import { Injectable } from '@nestjs/common';
import { Seeder } from 'nestjs-seeder';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from '../entities/customer.entity';
import { faker } from '@faker-js/faker';

@Injectable()
export class CustomerSeeder implements Seeder {
    constructor(
        @InjectRepository(Customer)
        private readonly customerRepository: Repository<Customer>,
    ) { }

    async seed(): Promise<any> {
        const customers = Array.from({ length: 10000 }).map(() => ({
            name: faker.person.fullName(),
            email: faker.internet.email(),
            avatarUrl: faker.image.avatar(),
        }));

        const chunkSize = 1000;
        for (let i = 0; i < customers.length; i += chunkSize) {
            await this.customerRepository
                .createQueryBuilder()
                .insert()
                .into(Customer)
                .values(customers.slice(i, i + chunkSize))
                .execute();
        }
    }

    async drop(): Promise<any> {
        return this.customerRepository.createQueryBuilder().delete().from(Customer).execute();
    }
}
