import { DataSource, DataSourceOptions } from 'typeorm';
import { runSeeders, SeederOptions } from 'typeorm-extension';

// Entities
import { AttributeValue } from './entities/attribute-value.entity';
import { Attribute } from './entities/attribute.entity';
import { Brand } from './entities/brand.entity';
import { Cart } from './entities/cart.entity';
import { CartItem } from './entities/cart-item.entity';
import { Category } from './entities/category.entity';
import { Collection } from './entities/collection.entity';
import { GenericNameFAQ } from './entities/generic-name-faq.entity';
import { GenericNameSafetyAdvice } from './entities/generic-name-safety-advice.entity';
import { GenericName } from './entities/generic-name.entity';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { OrderStatusHistory } from './entities/order-status-history.entity';
import { Payment } from './entities/payment.entity';
import { PaymentStatusChangeLog } from './entities/payment-status-change-log.entity';
import { ProductAttribute } from './entities/product-attribute.entity';
import { ProductCategory } from './entities/product-category.entity';
import { ProductCollection } from './entities/product-collection.entity';
import { ProductMedia } from './entities/product-media.entity';
import { Product } from './entities/product.entity';
import { ShopProductSKUVariant } from './entities/shop-product-sku-variant.entity';
import { ShopProductSKU } from './entities/shop-product-sku.entity';
import { ShopProduct } from './entities/shop-product.entity';
import { ShopWiseCart } from './entities/shop-wise-cart.entity';
import { ShopWiseOrder } from './entities/shop-wise-order.entity';
import { Shop } from './entities/shop.entity';

// Factories
import AttributeValueFactory from './database/factories/attribute-value.factory';
import AttributeFactory from './database/factories/attribute.factory';
import BrandFactory from './database/factories/brand.factory';
import CartFactory from './database/factories/cart.factory';
import CartItemFactory from './database/factories/cart-item.factory';
import CategoryFactory from './database/factories/category.factory';
import CollectionFactory from './database/factories/collection.factory';
import GenericNameFAQFactory from './database/factories/generic-name-faq.factory';
import GenericNameSafetyAdviceFactory from './database/factories/generic-name-safety-advice.factory';
import GenericNameFactory from './database/factories/generic-name.factory';
import OrderFactory from './database/factories/order.factory';
import OrderItemFactory from './database/factories/order-item.factory';
import OrderStatusHistoryFactory from './database/factories/order-status-history.factory';
import PaymentFactory from './database/factories/payment.factory';
import PaymentStatusChangeLogFactory from './database/factories/payment-status-change-log.factory';
import ProductAttributeFactory from './database/factories/product-attribute.factory';
import ProductCategoryFactory from './database/factories/product-category.factory';
import ProductCollectionFactory from './database/factories/product-collection.factory';
import ProductMediaFactory from './database/factories/product-media.factory';
import ProductFactory from './database/factories/product.factory';
import ShopProductSKUVariantFactory from './database/factories/shop-product-sku-variant.factory';
import ShopProductSKUFactory from './database/factories/shop-product-sku.factory';
import ShopProductFactory from './database/factories/shop-product.factory';
import ShopWiseCartFactory from './database/factories/shop-wise-cart.factory';
import ShopWiseOrderFactory from './database/factories/shop-wise-order.factory';
import ShopFactory from './database/factories/shop.factory';

import MainSeeder from './database/seeds/main.seeder';

const options: DataSourceOptions & SeederOptions = {
    type: 'postgres',
    url: 'postgres://testrabbi:Rabbi@1234@localhost:5432/devdb',
    entities: [
        AttributeValue, Attribute, Brand, Cart, CartItem, Category, Collection,
        GenericNameFAQ, GenericNameSafetyAdvice, GenericName,
        Order, OrderItem, OrderStatusHistory,
        Payment, PaymentStatusChangeLog,
        ProductAttribute, ProductCategory, ProductCollection, ProductMedia, Product,
        ShopProductSKUVariant, ShopProductSKU, ShopProduct,
        ShopWiseCart, ShopWiseOrder, Shop
    ],
    synchronize: true,
    seeds: [MainSeeder],
    factories: [
        AttributeValueFactory, AttributeFactory, BrandFactory, CartFactory, CartItemFactory,
        CategoryFactory, CollectionFactory,
        GenericNameFAQFactory, GenericNameSafetyAdviceFactory, GenericNameFactory,
        OrderFactory, OrderItemFactory, OrderStatusHistoryFactory,
        PaymentFactory, PaymentStatusChangeLogFactory,
        ProductAttributeFactory, ProductCategoryFactory, ProductCollectionFactory,
        ProductMediaFactory, ProductFactory,
        ShopProductSKUVariantFactory, ShopProductSKUFactory, ShopProductFactory,
        ShopWiseCartFactory, ShopWiseOrderFactory, ShopFactory
    ],
};

const dataSource = new DataSource(options);

dataSource.initialize().then(async () => {
    console.log('Data Source has been initialized!');

    if (process.argv.includes('--refresh')) {
        console.log('Refreshing database...');
        await dataSource.synchronize(true);
    }

    runSeeders(dataSource)
        .then(() => {
            console.log('Seeding completed successfully!');
            process.exit(0);
        })
        .catch((err) => {
            console.error('Error during seeding:', err);
            process.exit(1);
        });
}).catch((err) => {
    console.error('Error during Data Source initialization', err);
});
