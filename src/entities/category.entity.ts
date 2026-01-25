import {
  Entity,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  Index,
} from 'typeorm';
import { Product } from './product.entity';
import { CustomBaseEntity } from './default-entities/custom-base.entity';

@Entity()
export class Category extends CustomBaseEntity {
  @Column()
  @Index()
  name: string;

  @Column({ nullable: true })
  @Index()
  tag: string;

  @Column({ unique: true })
  slug: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  commission: number;

  @Column({ nullable: true })
  imagePath: string | null;

  @Column({ nullable: true })
  imageUrl: string | null;

  @Column({ name: 'parentId', nullable: true })
  @Index()
  parentId: number | null;

  @ManyToOne(() => Category, (category) => category.children, {
    nullable: true,
  })
  @JoinColumn({ name: 'parentId' })
  parent?: Category | null;

  @OneToMany(() => Category, (category) => category.parent, {
    nullable: true,
  })
  children?: Category[] | null;

  @Column({ nullable: true })
  sequenceNo: number;

  @Column({ nullable: true })
  @Index()
  isPopular: boolean;

  @Column({ default: true })
  @Index()
  isForMedicine: boolean;

  @Column({ default: true })
  @Index()
  isActive: boolean;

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

  @OneToMany(() => Product, (product) => product.category)
  products: Product[];
}