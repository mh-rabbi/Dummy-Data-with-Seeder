import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';

import { OrderItem } from './order-item.entity';
import { Order } from './order.entity';
import { Shop } from './shop.entity';
import { OrderStatusHistory } from './order-status-history.entity';
import { Payment } from './payment.entity';
import { CustomBaseEntity } from './default-entities/custom-base.entity';

@Entity()
export class ShopWiseOrder extends CustomBaseEntity {
  @Column()
  @Index()
  orderId: number;

  @Column()
  @Index()
  shopId: number;

  @Column({ nullable: true })
  @Index()
  shopWiseCartId: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  amount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  sellAmount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  sellDiscount: number; // amount - sellAmount

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  sellComission: number;

  @Column({ default: 0 })
  sellComissionCeil: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  sellerAmount: number; // sellAmount - sellCommissionCeil

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  deliveryCharge: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  moreDiscount: number; // More discount if has

  @Column({ default: 0 })
  moreDiscountFloor: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  payable: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  paidAmount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  dueAmount: number;

  @Column({ default: false })
  isPrescriptionRequired: boolean;

  @Column({ type: 'varchar', length: 50 })
  @Index()
  status: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  @Index()
  paymentStatus: string;

  @Column({ nullable: true })
  createdBy: number;

  @Column({ nullable: true })
  creatorType: string;

  @Column({ nullable: true })
  @Index()
  userId: number;

  @Column({ nullable: true })
  updatedBy: number;

  @Column({ nullable: true })
  updatorType: string;

  @Column({ nullable: true })
  invoiceLink: string;

  @Column({ nullable: true })
  note: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  creatorName: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  updaterName: string;

  @Column({ type: 'decimal', precision: 12, scale: 3, nullable: true })
  totalWeightGrams: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  weightRangeName: string;

  @ManyToOne(() => Order, (order) => order.shopWiseOrders, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'orderId' })
  order: Order;

  @OneToMany(() => OrderItem, (orderItem) => orderItem.shopWiseOrder, {
    cascade: true,
  })
  orderItems: OrderItem[];

  @ManyToOne(() => Shop, (shop) => shop.shopWiseOrders, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'shopId' })
  shop: Shop;

  @OneToMany(
    () => OrderStatusHistory,
    (orderStatusHistory) => orderStatusHistory.shopWiseOrder,
    { cascade: true },
  )
  orderStatusHistories: OrderStatusHistory[];

  @OneToMany(() => Payment, (payment) => payment.shopWiseOrder, {
    cascade: true,
  })
  payments: Payment[];
}
