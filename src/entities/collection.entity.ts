import {
  Entity,
  Column,
  OneToMany,
  Index,
} from 'typeorm';
import { CustomBaseEntity } from './default-entities/custom-base.entity';
import { Product } from './product.entity';

@Entity()
export class Collection extends CustomBaseEntity {
  @Column()
  @Index()
  name: string;

  @Column({ unique: true })
  slug: string;

  @Column({ nullable: true })
  imagePath: string | null;

  @Column({ nullable: true })
  imageUrl: string | null;

  @Column({ nullable: true })
  sequenceNo: number;

  @Column({ default: true })
  @Index()
  isActive: boolean;

  @Column({ nullable: true })
  @Index()
  type: string;

  @Column({ nullable: true })
  createdBy: number;

  @Column({ nullable: true })
  updatedBy: number;

  @Column({ nullable: true })
  deletedBy: number;

  @Column({ type: 'varchar', length: 250, nullable: true })
  creatorName: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  updaterName: string;

  @OneToMany(() => Product, (product) => product.collection)
  products: Product[];
}