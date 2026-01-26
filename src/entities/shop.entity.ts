import {
  Column,
  Entity,
  Index,
  OneToMany,
} from 'typeorm';

import { CustomBaseEntity } from './default-entities/custom-base.entity';


@Entity()
export class Shop extends CustomBaseEntity {
  @Column({ nullable: true })
  @Index()
  sellerId: number;

  @Column()
  @Index()
  name: string;

  @Column()
  address: string;

  @Column()
  @Index()
  phone: string;

  @Column()
  @Index()
  email: string;

  @Column({ nullable: true })
  lat: string;

  @Column({ nullable: true })
  lon: string;

  @Column({ nullable: true })
  location: string;

  @Column({ nullable: true })
  bannerPath: string ;

  @Column({ nullable: true })
  bannerUrl: string ;

  @Column({ nullable: true })
  logoPath: string ;

  @Column({ nullable: true })
  logoUrl: string ;

  @Column({ nullable: true })
  @Index()
  status: string;

  @Column({ default: true })
  @Index()
  isEnabledForSell: boolean;

  @Column({ default: true })
  @Index()
  isActive: boolean;

  //TODO: Need to remove after migration
  @Column({ default: false })
  isShukheeMart: boolean;

  @Column({ nullable: true })
  createdBy: number;

  @Column({ nullable: true })
  creatorType: string;

  @Column({ nullable: true })
  updatedBy: number;

  @Column({ nullable: true })
  deletedBy: number;

  @Column({ type: 'varchar', length: 250, nullable: true })
  creatorName: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  updaterName: string;
  
  // @OneToMany(() => ShopWiseOrder, (shopWiseOrder) => shopWiseOrder.shop)
  // shopWiseOrders: ShopWiseOrder[];

  // @OneToMany(() => ShopWiseCart, (shopWiseCart) => shopWiseCart.shop)
  // shopWiseCart: ShopWiseCart[];

  @Index()
  @Column({ type: 'varchar', nullable: true })
  shopType: string;
}
