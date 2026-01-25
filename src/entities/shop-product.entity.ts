import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
// import { CartItem } from '../cart/cart-item.entity';
// import { OrderItem } from '../order/order-item.entity';
import { Product } from './product.entity';
import { ShopProductSKU } from './shop-product-sku.entity';
import { CustomBaseEntity } from './default-entities/custom-base.entity';
import { Shop } from './shop.entity';
import { CartItem } from './cart-item.entity';
import { OrderItem } from './order-item.entity';

@Entity()
export class ShopProduct extends CustomBaseEntity {
  @Column({ nullable: false })
  @Index()
  shopId: number;

  @Column({ nullable: false })
  @Index()
  productId: number;

  @Column()
  @Index()
  status: string;

  @Column({ default: false })
  @Index()
  isActive: boolean;

  @Column({ default: false })
  @Index()
  isFeatured: boolean;

  @Column({ default: 0 })
  @Index()
  viewCount: number;

  @Column({ default: 0 })
  @Index()
  orderCount: number;

  @Column({ nullable: true })
  createdBy: number;

  @Column()
  creatorType: string;

  @Column({ nullable: true })
  updatedBy: number;

  @Column({ nullable: true })
  updatorType: string;

  @Column({ nullable: true })
  deletedBy: number;

  @Column({ type: 'decimal', precision: 3, scale: 1, nullable: true })
  averageRating: number;

  @Column({ type: 'varchar', length: 250, nullable: true })
  creatorName: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  updaterName: string;

  @ManyToOne(() => Shop)
  @JoinColumn({ name: 'shopId' })
  shop: Shop;

  @ManyToOne(() => Product, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'productId' })
  product: Product;

  @OneToMany(() => ShopProductSKU, (sku) => sku.shopProduct)
  shopProductSkus: ShopProductSKU[];

  @OneToMany(() => OrderItem, (orderItem) => orderItem.shopProduct)
  orderItems: OrderItem[];

  @OneToMany(() => CartItem, (cartItem) => cartItem.shopProduct)
  cartItems: CartItem[];
}
