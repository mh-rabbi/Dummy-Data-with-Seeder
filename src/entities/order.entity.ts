import {
    Entity,
    Column,
    ManyToOne,
} from 'typeorm';
import { Customer } from './customer.entity';
import { CustomBaseEntity } from './default-entities/custom-base.entity';

@Entity()
export class Order extends CustomBaseEntity {
    @Column()
    orderNumber: string;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    totalAmount: number;

    @ManyToOne(() => Customer, (customer) => customer.orders)
    customer: Customer;
}
