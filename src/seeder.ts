import { DataSource, DataSourceOptions } from 'typeorm';
import { runSeeders, SeederOptions } from 'typeorm-extension';
import { Product } from './entities/product.entity';
import { Order } from './entities/order.entity';
import { Category } from './entities/category.entity';
import { GenericName } from './entities/generic-name.entity';
import { GenericNameSafetyAdvice } from './entities/generic-name-safety-advice.entity';
import { GenericNameFAQ } from './entities/generic-name-faq.entity';
import { Brand } from './entities/brand.entity';
import { Collection } from './entities/collection.entity';
import { Attribute } from './entities/attribute.entity';
import { AttributeValue } from './entities/attribute-value.entity';
import { ProductAttribute } from './entities/product-attribute.entity';
import { ProductCategory } from './entities/product-category.entity';
import { ProductCollection } from './entities/product-collection.entity';
import { ProductMedia } from './entities/product-media.entity';
import { ShopProductSKUVariant } from './entities/shop-product-sku-variant.entity';
import { ShopProductSKU } from './entities/shop-product-sku.entity';
import { ShopProduct } from './entities/shop-product.entity';
import { Shop } from './entities/shop.entity';

import MainSeeder from './database/seeds/main.seeder';
import ProductFactory from './database/factories/product.factory';
import OrderFactory from './database/factories/order.factory';
import CategoryFactory from './database/factories/category.factory';
import GenericNameFactory from './database/factories/generic-name.factory';
import GenericNameSafetyAdviceFactory from './database/factories/generic-name-safety-advice.factory';
import GenericNameFAQFactory from './database/factories/generic-name-faq.factory';
import BrandFactory from './database/factories/brand.factory';
import CollectionFactory from './database/factories/collection.factory';
import AttributeFactory from './database/factories/attribute.factory';
import AttributeValueFactory from './database/factories/attribute-value.factory';
import ProductAttributeFactory from './database/factories/product-attribute.factory';
import ProductCategoryFactory from './database/factories/product-category.factory';
import ProductCollectionFactory from './database/factories/product-collection.factory';
import ProductMediaFactory from './database/factories/product-media.factory';
import ShopProductSKUVariantFactory from './database/factories/shop-product-sku-variant.factory';
import ShopProductSKUFactory from './database/factories/shop-product-sku.factory';
import ShopProductFactory from './database/factories/shop-product.factory';
import ShopFactory from './database/factories/shop.factory';

const options: DataSourceOptions & SeederOptions = {
    type: 'postgres',
    url: 'postgres://testrabbi:Rabbi@1234@localhost:5432/devdb',
    entities: [
         Product, Order,
        Category, GenericName, GenericNameSafetyAdvice, GenericNameFAQ, Brand, Collection,
        Attribute, AttributeValue, ProductAttribute, ProductCategory, ProductCollection, ProductMedia,
        ShopProductSKUVariant, ShopProductSKU, ShopProduct, Shop
    ],
    synchronize: true,
    seeds: [MainSeeder],
    factories: [
         ProductFactory, OrderFactory,
        CategoryFactory, GenericNameFactory, GenericNameSafetyAdviceFactory, GenericNameFAQFactory, BrandFactory, CollectionFactory,
        AttributeFactory, AttributeValueFactory, ProductAttributeFactory, ProductCategoryFactory, ProductCollectionFactory, ProductMediaFactory,
        ShopProductSKUVariantFactory, ShopProductSKUFactory, ShopProductFactory, ShopFactory
    ],
};

const dataSource = new DataSource(options);

dataSource.initialize().then(async () => {
    console.log('Data Source has been initialized!');

    // Check if --refresh flag is present
    if (process.argv.includes('--refresh')) {
        console.log('Refreshing database...');
        await dataSource.synchronize(true);
    }

    await runSeeders(dataSource);
    console.log('Seeding completed successfully!');
    process.exit(0);
}).catch((err) => {
    console.error('Error during Data Source initialization', err);
    process.exit(1);
});
