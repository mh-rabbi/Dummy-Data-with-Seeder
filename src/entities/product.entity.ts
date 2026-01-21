import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { Order } from '../entities/order.entity';

@Entity()
export class Product {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    productName: string;

    @Column()
    productQuantity: number;

    @Column('decimal')
    price: number;

    @ManyToMany(() => Order, (order) => order.products)
    orders: Order[];
}
