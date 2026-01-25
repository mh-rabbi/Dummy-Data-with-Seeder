import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Import all entities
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

@Module({
  imports: [
    TypeOrmModule.forRoot({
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
      synchronize: true, // For development only
    }),
    TypeOrmModule.forFeature([
      AttributeValue, Attribute, Brand, Cart, CartItem, Category, Collection,
      GenericNameFAQ, GenericNameSafetyAdvice, GenericName,
      Order, OrderItem, OrderStatusHistory,
      Payment, PaymentStatusChangeLog,
      ProductAttribute, ProductCategory, ProductCollection, ProductMedia, Product,
      ShopProductSKUVariant, ShopProductSKU, ShopProduct,
      ShopWiseCart, ShopWiseOrder, Shop
    ]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
