import {
  Entity,
  Column,
  OneToMany,
  Index,
} from 'typeorm';
import { Product } from './product.entity';
import { CustomBaseEntity } from './default-entities/custom-base.entity';

/**
 * Brand - Product [Many to Many Relation]
 */
@Entity()
export class Brand extends CustomBaseEntity {
  @Column()
  @Index()
  name: string;

  @Column({ unique: true })
  slug: string;

  @Column({ nullable: true })
  imagePath: string | null;

  @Column({ nullable: true })
  imageUrl: string | null;

  @Column({ default: true })
  @Index()
  isActive: boolean;

  @Column({ default: false })
  @Index()
  isFeatured: boolean;

  @Column({ nullable: true })
  sequenceNo: number;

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

  @OneToMany(() => Product, (product) => product.brand)
  products: Product[];
}