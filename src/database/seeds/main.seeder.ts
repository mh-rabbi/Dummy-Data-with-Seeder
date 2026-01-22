import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { DataSource } from 'typeorm';
import { faker } from '@faker-js/faker';
import { Customer } from '../../entities/customer.entity';
import { Product } from '../../entities/product.entity';
import { Order } from '../../entities/order.entity';
import { Category } from '../../entities/category.entity';
import { GenericName } from '../../entities/generic-name.entity';
import { GenericNameSafetyAdvice } from '../../entities/generic-name-safety-advice.entity';
import { GenericNameFAQ } from '../../entities/generic-name-faq.entity';
import { Brand } from '../../entities/brand.entity';
import { Collection } from '../../entities/collection.entity';

export default class MainSeeder implements Seeder {
    public async run(
        dataSource: DataSource,
        factoryManager: SeederFactoryManager
    ): Promise<any> {
        // --- 1. SET YOUR VOLUME HERE ---
        const COUNT = 10000;

        console.log(`Starting Instant Bulk Seeding: ${COUNT} records per entity`);

        // --- 2. INSTANT GENERATION (LOOP-FREE) ---
        // .saveMany() is the library method for "instant" generation without manual loops.
        // It uses optimized batched inserts.

        console.log('Generating Customers, Generics, Brands...');
        await factoryManager.get(Customer).saveMany(COUNT);
        const categories = await factoryManager.get(Category).saveMany(100);
        const brands = await factoryManager.get(Brand).saveMany(500);
        const collections = await factoryManager.get(Collection).saveMany(50);
        const genericNames = await factoryManager.get(GenericName).saveMany(COUNT);

        // --- 3. RELATIONAL GLUE ---
        // We only use loops here because the library needs to know WHICH id goes WHERE.
        // If the schema was fully relational (@ManyToOne), the library could do it automatically.
        // Since you're using manual IDs (e.g., genericNameId: number), we link them here.

        console.log('Linking Products and Orders...');
        const products: Product[] = [];
        const productFactory = factoryManager.get(Product);
        for (let i = 0; i < COUNT; i++) {
            const product = await productFactory.make();
            product.category = categories[Math.floor(Math.random() * categories.length)];
            product.brand = brands[Math.floor(Math.random() * brands.length)];
            product.collection = collections[Math.floor(Math.random() * collections.length)];
            products.push(product);

            if (products.length >= 2000) {
                await dataSource.getRepository(Product).save(products.splice(0, 2000));
            }
        }
        await dataSource.getRepository(Product).save(products);

        console.log('Linking Medical Advice & FAQs...');
        const adviceFactory = factoryManager.get(GenericNameSafetyAdvice);
        const faqFactory = factoryManager.get(GenericNameFAQ);

        const advices: GenericNameSafetyAdvice[] = [];
        const faqs: GenericNameFAQ[] = [];

        for (const gn of genericNames) {
            const advice = await adviceFactory.make();
            advice.genericNameId = gn.id; // Manual linking
            advices.push(advice);

            for (let j = 0; j < 1; j++) { // Reduced FAQ per gn for speed
                const faq = await faqFactory.make();
                faq.genericNameId = gn.id;
                faqs.push(faq);
            }

            if (advices.length >= 2000) {
                await dataSource.getRepository(GenericNameSafetyAdvice).save(advices.splice(0, 2000));
                await dataSource.getRepository(GenericNameFAQ).save(faqs.splice(0, 2000));
            }
        }
        await dataSource.getRepository(GenericNameSafetyAdvice).save(advices);
        await dataSource.getRepository(GenericNameFAQ).save(faqs);

        console.log('Seeding completed successfully!');
    }
}
