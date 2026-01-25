import {
  Column,
  Entity,
  Index,
} from 'typeorm';
import { CustomBaseEntity } from './default-entities/custom-base.entity';

/**
 * Pivot of Product - Collection
 * Product - Collectiob -> Many To Many Relation
 */

@Entity()
export class ProductCollection extends CustomBaseEntity {
  @Index()
  @Column({ nullable: false })
  productId: number;

  @Index()
  @Column({ nullable: false })
  collectionId: number;

  @Column({ default: true })
  @Index()
  isActive: boolean;

  @Column({ nullable: true })
  createdBy: number;

  @Column()
  creatorType: string;

  @Column({ nullable: true })
  updatedBy: number;

  @Column({ nullable: true })
  updatorType: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  creatorName: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  updaterName: string;

  @Column({ nullable: true })
  deletedBy: number;
}
