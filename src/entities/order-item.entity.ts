import { Column, Entity, Index, JoinColumn, ManyToOne, OneToOne } from 'typeorm';

import { ShopWiseOrder } from './shop-wise-order.entity';
import { CustomBaseEntity } from './default-entities/custom-base.entity';
import { Product } from './product.entity';
import { ShopProduct } from './shop-product.entity';
import { ShopProductSKU } from './shop-product-sku.entity';

@Entity()
export class OrderItem extends CustomBaseEntity {
  @Column()
  @Index()
  shopWiseOrderId: number;

  @Column({ nullable: false })
  @Index()
  productId: number;

  @Column( { nullable: false })
  @Index()
  shopProductId: number;

  @Column()
  @Index()
  shopProductSkuId: number;

  @Column({ default: 0 })
  quantity: number;

  @Column({ default: 0 })
  unitPrice: number;

  @Column({ default: 0 })
  unitDiscountPrice: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  sellAmount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  sellDiscount: number; // amount - sellAmount

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  sellComission: number;

  @Column({ default: 0 })
  sellComissionCeil: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  sellerAmount: number; // sellAmount - sellCommissionCeil

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  deliveryCharge: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  moreDiscount: number; // More discount if has

  @Column({ default: 0 })
  moreDiscountFloor: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  payable: number;

  @Column({ nullable: true })
  createdBy: number;

  @Column({ nullable: true })
  creatorType: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  creatorName: string;

  @Column({ default: false })
  isPrescriptionRequired: boolean;

  @Column({ nullable: true })
  @Index()
  userId: number;

  @Column({ default: false })
  @Index()
  isFrozen: boolean;

  @Column({ default: false })
  @Index()
  isReturned: boolean;

  @ManyToOne(() => ShopWiseOrder, (shopWiseOrder) => shopWiseOrder.orderItems, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'shopWiseOrderId' })
  shopWiseOrder: ShopWiseOrder;

  @ManyToOne(() => Product, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'productId' })
  product: Product;

  @ManyToOne(() => ShopProduct, (shopProduct) => shopProduct.orderItems)
  @JoinColumn({ name: 'shopProductId' })
  shopProduct: ShopProduct;

  @ManyToOne(() => ShopProductSKU, { nullable: true })
  @JoinColumn({ name: 'shopProductSkuId' })
  shopProductSku?: ShopProductSKU;

  // @OneToOne(
  //   () => OrderReturnItem,
  //   (orderReturnItem) => orderReturnItem.orderItem,
  //   {
  //     cascade: true,
  //   },
  // )
  // orderReturnItem?: OrderReturnItem;
}
