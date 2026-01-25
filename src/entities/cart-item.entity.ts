import { CustomBaseEntity } from './default-entities/custom-base.entity';
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Product } from './product.entity';
import { ShopWiseCart } from './shop-wise-cart.entity';
import { ShopProductSKU } from './shop-product-sku.entity';
import { ShopProduct } from './shop-product.entity';


@Entity()
export class CartItem extends CustomBaseEntity {
  @Column()
  @Index()
  shopWiseCartId: number;

  @Column()
  @Index()
  productId: number;

  @Column()
  @Index()
  shopProductId: number;

  @Column()
  @Index()
  shopProductSkuId: number;

  @Column()
  quantity: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  sellAmount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  deliveryCharge: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  discount: number; // More discount if has

  @Column({ default: 0 })
  discountFloor: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  payable: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  weight: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  height: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  width: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  length: number;

  @Column({ default: false})
  isPrescriptionRequired: boolean;

  @Column({ default: false})
  isFrozen: boolean;

  @ManyToOne(() => Product, { nullable: true })
  @JoinColumn({ name: 'productId' })
  product: Product | null;

  @ManyToOne(() => ShopWiseCart, (cart) => cart.cartItems, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'shopWiseCartId' })
  shopWiseCart: ShopWiseCart;

  @ManyToOne(() => ShopProductSKU, (shopProductSku) => shopProductSku.cartItems)
  @JoinColumn({ name: 'shopProductSkuId' })
  shopProductSku: ShopProductSKU;

  @ManyToOne(() => ShopProduct, (shopProduct) => shopProduct.cartItems)
  @JoinColumn({ name: 'shopProductId' })
  shopProduct: ShopProduct;
}
