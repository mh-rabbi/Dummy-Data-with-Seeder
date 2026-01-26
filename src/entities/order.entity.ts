import { Column, Entity, Index, OneToMany, OneToOne } from 'typeorm';
import { CustomBaseEntity } from './default-entities/custom-base.entity';


@Entity()
export class Order extends CustomBaseEntity {
//   @Column({ type: 'decimal', precision: 10, scale: 2 })
//   amount: number;

//   @Column({ type: 'decimal', precision: 10, scale: 2 })
//   sellAmount: number;

//   @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
//   sellDiscount: number; // amount - sellAmount

//   @Column({ type: 'varchar', length: 225, nullable: true })
//   couponCode: string;

//   @Column({ type: 'varchar', length: 225, nullable: true })
//   serviceSlug: string;

//   @Column({ type: 'decimal', nullable: true })
//   couponDiscount: number;

//   @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
//   couponDiscountFloor: number;

//   @Column({ type: 'decimal', precision: 10, scale: 2 })
//   sellComission: number;

//   @Column({ default: 0 })
//   sellComissionCeil: number;

//   @Column({ type: 'decimal', precision: 10, scale: 2 })
//   deliveryCharge: number;

//   @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
//   serviceCharge: number;

//   @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
//   gatewayCharge: number;

//   @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
//   moreDiscount: number; // More discount if has

//   @Column({ default: 0 })
//   moreDiscountFloor: number; // More discount if has

//   @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
//   payable: number;

//   @Column({ type: 'varchar', length: 50, nullable: true })
//   @Index()
//   status: string;

//   @Column({ type: 'varchar', length: 50, nullable: true })
//   @Index()
//   paymentStatus: string;

//   @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
//   paidAmount: number;

//   @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
//   dueAmount: number;

//   @Column({ type: 'text', nullable: true })
//   note: string;

//   @Column({ type: 'varchar', length: 100 })
//   @Index()
//   invoiceId: string;

//   @Column({ nullable: true })
//   invoiceLink: string;

//   @Column({ type: 'varchar', length: 100, nullable: true })
//   @Index()
//   trackingNumber: string | null;

//   @Column({ nullable: true })
//   prescriptionPath: string | null;

//   @Column({ nullable: true })
//   @Index()
//   deliveryMethod: string;

//   @Column({ nullable: true })
//   @Index()
//   deliveryMethodId: number;

//   @Column({ type: 'decimal', precision: 12, scale: 3, nullable: true })
//   totalWeightGrams: number;

//   @Column({ type: 'varchar', length: 100, nullable: true })
//   weightRangeName: string;

//   @Column({ nullable: true })
//   prescriptionUrl: string | null;

//   @Column({ type: 'boolean', default: false })
//   @Index()
//   isPrescribed: boolean;

// //   @OneToMany(() => ShopWiseOrder, (shopWiseOrder) => shopWiseOrder.order, {
// //     cascade: true,
// //     nullable: true,
// //   })
// //   shopWiseOrders: ShopWiseOrder[] | null;

//   @Column({ nullable: true })
//   createdBy: number;

//   @Column({ type: 'varchar', length: 50 })
//   creatorType: string;

//   @Column({ nullable: true })
//   updatedBy: number;

//   @Column({ type: 'varchar', length: 50, nullable: true })
//   updaterType: string;

//   @Column({ type: 'varchar', length: 250, nullable: true })
//   creatorName: string;

//   @Column({ type: 'varchar', length: 250, nullable: true })
//   updaterName: string;

//   @Column({ nullable: true })
//   @Index()
//   userId: number;

// //   @OneToOne(
// //     () => UserOrderTracking,
// //     (userOrderTracking) => userOrderTracking.order,
// //     { cascade: true },
// //   )
// //   userOrderTracking: UserOrderTracking;

// //   @OneToMany(
// //     () => OrderStatusHistory,
// //     (orderStatusHistory) => orderStatusHistory.order,
// //     { cascade: true },
// //   )
// //   orderStatusHistories: OrderStatusHistory[];

// //   @OneToMany(() => Payment, (payment) => payment.order, {
// //     cascade: true,
// //     nullable: true,
// //   })
// //   payments: Payment[] | null;

//   @Column({ type: 'varchar', length: 10, nullable: true })
//   @Index()
//   podCode: string | null;

// //   @OneToOne(
// //     () => ExternalLogisticInfo,
// //     (externalLogisticInfo) => externalLogisticInfo.order,
// //   )
// //   externalLogisticInfo: ExternalLogisticInfo;

//   @Column({
//     type: 'varchar',
//     default: null,
//     nullable: true,
//   })
//   @Index()
//   deliveryFulfilledBy: string;
}
