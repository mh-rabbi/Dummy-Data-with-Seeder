import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { DataSource } from 'typeorm';
import { faker } from '@faker-js/faker';
import { Customer } from '../../entities/customer.entity';
import { Product } from '../../entities/product.entity';
import { Order } from '../../entities/order.entity';
import { Category } from '../../entities/category.entity';
import { GenericName } from '../../entities/generic-name.entity';
import { GenericNameFAQ } from '../../entities/generic-name-faq.entity';
import { Brand } from '../../entities/brand.entity';
import { Collection } from '../../entities/collection.entity';
import { GenericNameSafetyAdvice } from '../../entities/generic-name-safety-advice.entity';

export default class MainSeeder implements Seeder {
    public async run(
        dataSource: DataSource,
        factoryManager: SeederFactoryManager
    ): Promise<any> {
        const COUNT = 10000;

        console.log('🚀 Loading Shortcut Seeder (Batch Optimized)...');

        // 1. Instant structural data (Zero loops here)
        const categories = await factoryManager.get(Category).saveMany(100);
        const brands = await factoryManager.get(Brand).saveMany(500);
        const collections = await factoryManager.get(Collection).saveMany(50);
        const customers = await factoryManager.get(Customer).saveMany(COUNT);
        const genericNames = await factoryManager.get(GenericName).saveMany(COUNT);

        // 2. Relational Seeding using Batch Shortcut
        // We use a loop for relations, but keep it very concise.

        console.log('📦 Seeding Products and Orders...');
        const productRepo = dataSource.getRepository(Product);
        const orderRepo = dataSource.getRepository(Order);

        for (let i = 0; i < COUNT; i += 2000) {
            const productBatch = await Promise.all(
                Array.from({ length: 2000 }).map(() => // this block actually creats the empty list with 2k slots
                    factoryManager.get(Product).make({// create data but not save now in databse
                        category: faker.helpers.arrayElement(categories),
                        brand: faker.helpers.arrayElement(brands),
                        collection: faker.helpers.arrayElement(collections)
                    })
                )
            );
            await productRepo.save(productBatch);

            const orderBatch = await Promise.all(
                Array.from({ length: 2000 }).map(() =>
                    factoryManager.get(Order).make({
                        customer: faker.helpers.arrayElement(customers)
                    })
                )
            );
            await orderRepo.save(orderBatch);
            console.log(`- Processed ${i + 2000} products/orders...`);
        }

        console.log('🏥 Seeding Medical Advice & FAQs...');
        const faqRepo = dataSource.getRepository(GenericNameFAQ);
        const adviceRepo = dataSource.getRepository(GenericNameSafetyAdvice);

        // Instead of picking a random category, this code is more specific. It says: "For every GenericName in this chunk, create one FAQ and link it specifically to THIS generic name." This ensures that every medicine gets exactly one FAQ.

        for (let i = 0; i < genericNames.length; i += 2000) { //By using Batches of 2000, i get the best balance of speed and memory safety.

            const chunk = genericNames.slice(i, i + 2000);

            const faqBatch = await Promise.all(
                chunk.map((gn) => factoryManager.get(GenericNameFAQ).make({ genericName: gn }))
            );
            await faqRepo.save(faqBatch);

            const adviceBatch = await Promise.all(
                chunk.map((gn) => factoryManager.get(GenericNameSafetyAdvice).make({ genericName: gn }))
            );
            await adviceRepo.save(adviceBatch);
            console.log(`- Linked ${i + chunk.length} medical records...`);
        }

        console.log('✅ Seeding completed successfully!');
    }
}
