import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { DataSource } from 'typeorm';
import { faker } from '@faker-js/faker';

import { Category } from '../../entities/category.entity';
import { Brand } from '../../entities/brand.entity';
import { Collection } from '../../entities/collection.entity';
import { GenericName } from '../../entities/generic-name.entity';
import { GenericNameFAQ } from '../../entities/generic-name-faq.entity';
import { GenericNameSafetyAdvice } from '../../entities/generic-name-safety-advice.entity';
import { Attribute } from '../../entities/attribute.entity';
import { AttributeValue } from '../../entities/attribute-value.entity';
import { Product } from '../../entities/product.entity';
import { Shop } from '../../entities/shop.entity';
import { ShopProduct } from '../../entities/shop-product.entity';
import { ShopProductSKU } from '../../entities/shop-product-sku.entity';
import { ProductMedia } from '../../entities/product-media.entity';

export default class MainSeeder implements Seeder {
    public async run(
        dataSource: DataSource,
        factoryManager: SeederFactoryManager
    ): Promise<any> {
        console.log('🚀 Starting Refined Medicine Domain Seeding...');

        // 1. Initial Data
        console.log('- Seeding Base Entities...');
        const categories = await factoryManager.get(Category).saveMany(20);
        const brands = await factoryManager.get(Brand).saveMany(20);
        const collections = await factoryManager.get(Collection).saveMany(10);
        const genericNames = await factoryManager.get(GenericName).saveMany(100);
        const attributes = await factoryManager.get(Attribute).saveMany(10);
        const shops = await factoryManager.get(Shop).saveMany(10);

        // 2. Attribute Values
        console.log('- Linking Attribute Values...');
        const attrValues = await Promise.all(
            Array.from({ length: 50 }).map(() =>
                factoryManager.get(AttributeValue).make({
                    attribute: faker.helpers.arrayElement(attributes)
                })
            )
        );
        await dataSource.getRepository(AttributeValue).save(attrValues);

        // 3. Products
        console.log('- Generating Products...');
        const products: Product[] = [];
        for (let i = 0; i < 100; i++) {
            const product = await factoryManager.get(Product).make({
                category: faker.helpers.arrayElement(categories),
                brand: faker.helpers.arrayElement(brands),
                collection: faker.helpers.arrayElement(collections),
                genericName: faker.helpers.arrayElement(genericNames),
                categoryId: faker.helpers.arrayElement(categories).id, // Ensure IDs are set if used in JoinColumn
            });
            products.push(product);
        }
        const savedProducts = await dataSource.getRepository(Product).save(products);

        // 4. Shop Products and SKUs
        console.log('- Populating Shop Inventories...');
        for (const shop of shops) {
            const shopProducts: ShopProduct[] = await Promise.all(
                Array.from({ length: 15 }).map(() =>
                    factoryManager.get(ShopProduct).make({
                        shop: shop,
                        product: faker.helpers.arrayElement(savedProducts)
                    })
                )
            );
            const savedSPs = await dataSource.getRepository(ShopProduct).save(shopProducts);

            const skus: ShopProductSKU[] = await Promise.all(
                savedSPs.map((sp) =>
                    factoryManager.get(ShopProductSKU).make({ shopProduct: sp })
                )
            );
            await dataSource.getRepository(ShopProductSKU).save(skus);
        }

        // 5. Medical Advice & FAQs
        console.log('- Linking Health Records & FAQs...');
        for (const gn of genericNames) {
            const advice = await factoryManager.get(GenericNameSafetyAdvice).make({
                genericName: gn,
                genericNameId: gn.id
            });
            await dataSource.getRepository(GenericNameSafetyAdvice).save(advice);

            const faqs = await Promise.all(
                Array.from({ length: 2 }).map(() =>
                    factoryManager.get(GenericNameFAQ).make({ genericName: gn })
                )
            );
            await dataSource.getRepository(GenericNameFAQ).save(faqs);
        }

        // 6. Media
        console.log('- Attaching Product Media...');
        const media = await Promise.all(
            savedProducts.map((p) =>
                factoryManager.get(ProductMedia).make({ productId: p.id })
            )
        );
        await dataSource.getRepository(ProductMedia).save(media);

        console.log('✅ Seeding Sequence Completed Successfully!');
    }
}
