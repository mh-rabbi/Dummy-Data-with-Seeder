import { CustomBaseEntity } from './default-entities/custom-base.entity';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { CartItem } from './cart-item.entity';
import { Shop } from './shop.entity';

@Entity()
export class ShopWiseCart extends CustomBaseEntity {
  @Column()
  @Index()
  shopId: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  amount: number;
  
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  sellAmount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  deliveryCharge: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  discount: number; // More discount if has

  @Column({ default: 0 })
  discountFloor: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  payable: number;

  @Column({ default: false })
  isPrescriptionRequired: boolean;

  @OneToMany(() => CartItem, (cartItem) => cartItem.shopWiseCart, {
    cascade: true,
  })
  cartItems: CartItem[];

  @Column({ nullable: true })
  @Index()
  createdBy: number;

  @Column({ nullable: true })
  creatorType: string;

  @Column({ nullable: true })
  updatedBy: number;

  @Column({ type: 'varchar', length: 250, nullable: true })
  updaterType: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  creatorName: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  updaterName: string;

  @Column({ nullable: true })
  @Index()
  userId: number;

  @ManyToOne(() => Shop, (shop) => shop.shopWiseCart, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'shopId' })
  shop: Shop;
}
