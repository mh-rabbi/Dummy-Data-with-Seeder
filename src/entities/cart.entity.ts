import { CustomBaseEntity } from './default-entities/custom-base.entity';
import { Column, Entity, OneToMany } from 'typeorm';

@Entity()
export class Cart extends CustomBaseEntity {
  @Column({ type: 'decimal', scale: 2 })
  amount: number; // Total Amount

  @Column({ type: 'decimal', scale: 2 })
  sellAmount: number; // Amount after applying discount

  @Column({ type: 'decimal', scale: 2, default: 0 })
  deliveryCharge: number;

  @Column({ type: 'decimal', scale: 2, default: 0 })
  serviceCharge: number;

  @Column({ type: 'decimal', scale: 2, default: 0 })
  gatewayCharge: number;

  @Column({ type: 'decimal', scale: 2, default: 0 })
  payable: number; // Total payable amount

  @Column()
  createdBy: number;

  @Column({ type: 'varchar', length: 250, nullable: true })
  creatorName: string;

  @Column({ nullable: true })
  updatedBy: number;
  
  @Column({ type: 'varchar', length: 250, nullable: true })
  updaterName: string;
}
