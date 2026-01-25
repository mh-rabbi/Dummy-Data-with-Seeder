import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { Order } from './order.entity';
import { ShopWiseOrder } from './shop-wise-order.entity';
import { CustomBaseEntity } from './default-entities/custom-base.entity';

@Entity()
export class OrderStatusHistory extends CustomBaseEntity {
  @Column()
  @Index()
  orderId: number;

  @Column()
  @Index()
  shopWiseOrderId: number;

  @Column({ type: 'varchar', length: 50 })
  @Index()
  orderStatus: string;

  @Column({ nullable: true })
  createdBy: number;

  @Column({ nullable: true })
  @Index()
  userId: number;

  @Column({ type: 'varchar', length: 250, nullable: true })
  creatorName: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  creatorRole: string;

  @Column({ type: 'varchar', length: 50 })
  creatorType: string;

  @Column({ type: 'text', nullable: true })
  note: string | null;

  @Column({ nullable: true })
  assignedTo: number;

  @Column({ nullable: true })
  assigneeName: string;

  @Column({ nullable: true })
  assigneeRole: string;

  @ManyToOne(() => Order, (order) => order.orderStatusHistories, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'orderId' })
  order: Order;

  @ManyToOne(
    () => ShopWiseOrder,
    (shopWiseOrder) => shopWiseOrder.orderStatusHistories,
    {
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn({ name: 'shopWiseOrderId' })
  shopWiseOrder: ShopWiseOrder;
}
