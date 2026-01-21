import { DataSource, DataSourceOptions } from 'typeorm';
import { runSeeders, SeederOptions } from 'typeorm-extension';
import { Customer } from './entities/customer.entity';
import { Product } from './entities/product.entity';
import { Order } from './entities/order.entity';
import { Category } from './entities/category.entity';
import { GenericName } from './entities/generic-name.entity';
import { GenericNameSafetyAdvice } from './entities/generic-name-safety-advice.entity';
import { GenericNameFAQ } from './entities/generic-name-faq.entity';
import { Brand } from './entities/brand.entity';
import { Collection } from './entities/collection.entity';

import MainSeeder from './database/seeds/main.seeder';
import CustomerFactory from './database/factories/customer.factory';
import ProductFactory from './database/factories/product.factory';
import OrderFactory from './database/factories/order.factory';
import CategoryFactory from './database/factories/category.factory';
import GenericNameFactory from './database/factories/generic-name.factory';
import GenericNameSafetyAdviceFactory from './database/factories/generic-name-safety-advice.factory';
import GenericNameFAQFactory from './database/factories/generic-name-faq.factory';
import BrandFactory from './database/factories/brand.factory';
import CollectionFactory from './database/factories/collection.factory';

const options: DataSourceOptions & SeederOptions = {
    type: 'postgres',
    url: 'postgres://testrabbi:Rabbi@1234@localhost:5432/devdb',
    entities: [
        Customer, Product, Order,
        Category, GenericName, GenericNameSafetyAdvice, GenericNameFAQ, Brand, Collection
    ],
    synchronize: true,
    seeds: [MainSeeder],
    factories: [
        CustomerFactory, ProductFactory, OrderFactory,
        CategoryFactory, GenericNameFactory, GenericNameSafetyAdviceFactory, GenericNameFAQFactory, BrandFactory, CollectionFactory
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
