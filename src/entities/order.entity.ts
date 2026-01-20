import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinTable } from 'typeorm';
import { Customer } from './customer.entity';
import { Product } from './product.entity';

@Entity()
export class Order {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'timestamp' })
    orderTime: Date;

    @Column({ type: 'date' })
    orderDate: Date;

    @ManyToOne(() => Customer, (customer) => customer.orders)
    customer: Customer;

    @ManyToMany(() => Product, (product) => product.orders)
    @JoinTable()
    products: Product[];
}
