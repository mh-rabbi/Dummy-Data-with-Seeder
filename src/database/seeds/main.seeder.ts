import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { DataSource } from 'typeorm';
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
        const customerFactory = factoryManager.get(Customer);
        const productFactory = factoryManager.get(Product);
        const orderFactory = factoryManager.get(Order);
        const categoryFactory = factoryManager.get(Category);
        const genericNameFactory = factoryManager.get(GenericName);
        const safetyAdviceFactory = factoryManager.get(GenericNameSafetyAdvice);
        const faqFactory = factoryManager.get(GenericNameFAQ);
        const brandFactory = factoryManager.get(Brand);
        const collectionFactory = factoryManager.get(Collection);

        // --- Original Domain ---
        console.log('Seeding Customers...');
        await customerFactory.saveMany(5000);

        console.log('Seeding Products...');
        await productFactory.saveMany(2000);

        const customers = await dataSource.getRepository(Customer).find({ select: ['id'] });
        const products = await dataSource.getRepository(Product).find({ select: ['id'] });

        console.log('Seeding Orders...');
        const totalOrders = 5000;
        const chunkSize = 1000;
        for (let i = 0; i < totalOrders; i += chunkSize) {
            const orders: Order[] = [];
            for (let j = 0; j < chunkSize; j++) {
                const order = await orderFactory.make();
                order.customer = customers[Math.floor(Math.random() * customers.length)];
                const randomProductCount = Math.floor(Math.random() * 5) + 1;
                const selectedProducts: Product[] = [];
                const selectedProductIds = new Set<number>();
                while (selectedProductIds.size < randomProductCount) {
                    const randomProduct = products[Math.floor(Math.random() * products.length)];
                    if (!selectedProductIds.has(randomProduct.id)) {
                        selectedProductIds.add(randomProduct.id);
                        selectedProducts.push(randomProduct);
                    }
                }
                order.products = selectedProducts;
                orders.push(order);
            }
            await dataSource.getRepository(Order).save(orders);
            console.log(`Inserted ${i + chunkSize} orders...`);
        }

        // --- Medicine Domain ---
        console.log('Seeding Categories...');
        const categories = await categoryFactory.saveMany(20);
        for (const cat of categories) {
            if (Math.random() > 0.7) {
                const subCats: Category[] = [];
                for (let k = 0; k < 3; k++) {
                    const sub = await categoryFactory.make();
                    sub.parentCategory = cat;
                    subCats.push(sub);
                }
                await dataSource.getRepository(Category).save(subCats);
            }
        }
        const allCategories = await dataSource.getRepository(Category).find();

        console.log('Seeding Generic Names and Safety Advice...');
        const totalGenerics = 500;
        for (let i = 0; i < totalGenerics; i += 100) {
            const genericNames: GenericName[] = [];
            for (let k = 0; k < 100; k++) {
                const gn = await genericNameFactory.make();
                gn.category = allCategories[Math.floor(Math.random() * allCategories.length)];
                genericNames.push(gn);
            }
            const savedGenerics = await dataSource.getRepository(GenericName).save(genericNames);

            const advices: GenericNameSafetyAdvice[] = [];
            for (const gn of savedGenerics) {
                const advice = await safetyAdviceFactory.make();
                advice.genericName = gn;
                advices.push(advice);
            }
            await dataSource.getRepository(GenericNameSafetyAdvice).save(advices);
        }
        const allGenerics = await dataSource.getRepository(GenericName).find();

        console.log('Seeding FAQs...');
        for (let i = 0; i < 1000; i += 500) {
            const faqs: GenericNameFAQ[] = [];
            for (let k = 0; k < 500; k++) {
                const faq = await faqFactory.make();
                faq.genericName = allGenerics[Math.floor(Math.random() * allGenerics.length)];
                faqs.push(faq);
            }
            await dataSource.getRepository(GenericNameFAQ).save(faqs);
        }

        console.log('Seeding Brands...');
        for (let i = 0; i < 2000; i += 500) {
            const brands: Brand[] = [];
            for (let k = 0; k < 500; k++) {
                const brand = await brandFactory.make();
                brand.genericName = allGenerics[Math.floor(Math.random() * allGenerics.length)];
                brands.push(brand);
            }
            await dataSource.getRepository(Brand).save(brands);
        }
        const allBrands = await dataSource.getRepository(Brand).find();

        console.log('Seeding Collections...');
        const collections = await collectionFactory.saveMany(10);
        for (const col of collections) {
            const randomGenerics: GenericName[] = [];
            for (let i = 0; i < 5; i++) {
                randomGenerics.push(allGenerics[Math.floor(Math.random() * allGenerics.length)]);
            }
            col.genericNames = randomGenerics;

            const randomBrands: Brand[] = [];
            for (let i = 0; i < 5; i++) {
                randomBrands.push(allBrands[Math.floor(Math.random() * allBrands.length)]);
            }
            col.brands = randomBrands;
            await dataSource.getRepository(Collection).save(col);
        }

        console.log('Seeding completed successfully!');
    }
}
