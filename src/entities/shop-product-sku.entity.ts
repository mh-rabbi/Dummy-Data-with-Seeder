import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
// import { CartItem } from './default-entities/custom-base.entity';
import { CustomBaseEntity } from './default-entities/custom-base.entity';
import { ShopProductSKUVariant } from './shop-product-sku-variant.entity';
import { ShopProduct } from './shop-product.entity';
import { CartItem } from './cart-item.entity';

@Entity()
export class ShopProductSKU extends CustomBaseEntity {
  @Column({ nullable: false })
  @Index()
  shopProductId: number;

  @Column()
  @Index()
  sku: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'text', nullable: true })
  imagePath: string | null;

  @Column({ type: 'text', nullable: true })
  imageUrl: string | null;

  @Column({ default: 0 })
  quantity: number;

  @Column({ default: 0 })
  price: number;

  @Column({ default: 0 })
  discountPrice: number;

  @Column({ type: 'timestamp', nullable: true })
  discountPriceStartDate: Date | null;

  @Column({ type: 'timestamp', nullable: true })
  discountPriceEndDate: Date | null;

  @Column({ default: 0 })
  discountPercentage: number;

  @Column({ default: false })
  @Index()
  isDefault: boolean;

  @Column({ default: true })
  @Index()
  isActive: boolean;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  weight: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  height: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  width: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  length: number;

  @Column({ default: false })
  @Index()
  isDeleted: boolean;

  @Column({ nullable: true })
  createdBy: number;

  @Column({ nullable: true })
  updatedBy: number;

  @Column({ nullable: true })
  creatorType: string;

  @Column({ nullable: true })
  updatorType: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  creatorName: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  updaterName: string;

  @ManyToOne(() => ShopProduct, (shopProduct) => shopProduct.shopProductSkus, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'shopProductId' })
  shopProduct: ShopProduct;

  @OneToMany(() => ShopProductSKUVariant, (variant) => variant.shopProductSku, {
    cascade: true,
  })
  skuVariants: ShopProductSKUVariant[];

  @OneToMany(() => CartItem, (cartItem) => cartItem.shopProductSku)
  cartItems: CartItem[];
}
