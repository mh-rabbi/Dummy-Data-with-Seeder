import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany } from 'typeorm';

import { PaymentStatusChangeLog } from './payment-status-change-log.entity';
import { CustomBaseEntity } from './default-entities/custom-base.entity';
import { Order } from './order.entity';
import { ShopWiseOrder } from './shop-wise-order.entity';

@Entity()
export class Payment extends CustomBaseEntity {
  @Column({ nullable: false })
  @Index()
  orderId: number; // Order Id

  @Column({ nullable: false })
  @Index()
  shopWiseOrderId: number;

  @Column()
  targetType: string;

  @Column()
  @Index()
  userId: number;

  @Column()
  userType: string;

  @Column({ type: 'text' })
  @Index()
  transactionId: string;

  @Column()
  currency: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  amount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  storeAmount: number;

  @Column({ type: 'decimal', precision: 20, scale: 2, nullable: true })
  gatewayCommission: number;

  @Column({ nullable: true })
  payerMobile: string;

  @Column({ nullable: true })
  @Index()
  paymentMethod: string;

  @Column({ nullable: true })
  gatewayType: string;

  @Column({ type: 'json', nullable: true })
  response: string;

  @Column()
  @Index()
  status: string;

  @Column({ nullable: true })
  createdBy: number;

  @Column({ nullable: true })
  creatorType: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  creatorName: string;

  @Column({ nullable: true })
  updatedBy: number;

  @Column({ nullable: true })
  updaterType: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  updaterName: string;

  @OneToMany(() => PaymentStatusChangeLog, (log) => log.payment, {
    cascade: true,
  })
  statusChangeLogs: PaymentStatusChangeLog[];

  @ManyToOne(() => Order, (order) => order.payments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'orderId' })
  order: Order;

  @ManyToOne(() => ShopWiseOrder, (shopWiseOrder) => shopWiseOrder.payments, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'shopWiseOrderId' })
  shopWiseOrder: ShopWiseOrder;
}
