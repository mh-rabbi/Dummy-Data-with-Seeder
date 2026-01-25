import {
  Column,
  Entity,
  Index,
  OneToMany,
} from 'typeorm';

import { CustomBaseEntity } from './default-entities/custom-base.entity';
import { ShopWiseOrder } from './shop-wise-order.entity';
import { ShopWiseCart } from './shop-wise-cart.entity';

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

  @Column({
    type: 'geography', // PostGIS type, stores coordinates on Earth's surface
    spatialFeatureType: 'Point', // Shape type → here, a single point (lon/lat)
    srid: 4326, // Spatial Reference ID → WGS84 (standard GPS coordinates)
  })
  location: { type: 'Point'; coordinates: [number, number] };

  @Column({ nullable: true })
  bannerPath: string | null;

  @Column({ nullable: true })
  bannerUrl: string | null;

  @Column({ nullable: true })
  logoPath: string | null;

  @Column({ nullable: true })
  logoUrl: string | null;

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
  
  @OneToMany(() => ShopWiseOrder, (shopWiseOrder) => shopWiseOrder.shop)
  shopWiseOrders: ShopWiseOrder[];

  @OneToMany(() => ShopWiseCart, (shopWiseCart) => shopWiseCart.shop)
  shopWiseCart: ShopWiseCart[];

  @Index()
  @Column({ type: 'varchar', nullable: true })
  @Index()
  shopType: string;
}
