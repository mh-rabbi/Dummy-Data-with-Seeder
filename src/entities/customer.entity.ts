import { Entity, Column, OneToMany } from 'typeorm';
import { Order } from './order.entity';
import { CustomBaseEntity } from './default-entities/custom-base.entity';

@Entity()
export class Customer extends CustomBaseEntity {
  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  avatarUrl: string;

  @OneToMany(() => Order, (order) => order.customer)
  orders: Order[];
}
