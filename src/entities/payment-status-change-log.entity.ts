import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';

import { Payment } from './payment.entity';
import { CustomBaseEntity } from './default-entities/custom-base.entity';

@Entity()
export class PaymentStatusChangeLog extends CustomBaseEntity {
  @Column()
  @Index()
  paymentId: number;

  @Column()
  previousStatus: string;

  @Column()
  currentStatus: string;

  @Column({ nullable: true })
  @Index()
  changedBy: number;

  @Column({ type: 'varchar', length: 250, nullable: true })
  changerName: string;

  @Column({ nullable: true })
  changorType: string;

  @Column('json', {
    nullable: true,
  })
  response: string;

  @ManyToOne(() => Payment, (payment) => payment.statusChangeLogs, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'paymentId' })
  payment: Payment;
}
