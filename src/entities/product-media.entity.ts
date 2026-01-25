import {
  Column,
  Entity,
  Index,
} from 'typeorm';
import { CustomBaseEntity } from './default-entities/custom-base.entity';

@Entity()
export class ProductMedia extends CustomBaseEntity{
  @Column({ nullable: false })
  @Index()
  productId: number;

  @Column()
  mediaPath: string;

  @Column()
  mediaUrl: string;

  @Column()
  mediaType: string;

  @Column({ default: false })
  @Index()
  isMain: boolean;

  @Column({ nullable: true })
  externalMediaUrl: string;

  @Column({ nullable: true })
  externalMediaType: string;

  @Column({ nullable: true })
  createdBy: number;

  @Column({ nullable: true })
  updatedBy: number;

  @Column({ type: 'varchar', length: 250, nullable: true })
  creatorType: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  updaterType: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  creatorName: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  updaterName: string;
}
