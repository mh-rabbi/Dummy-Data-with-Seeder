import {
  Entity,
  Column,
  Index,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { CustomBaseEntity } from './default-entities/custom-base.entity';
import { GenericName } from './generic-name.entity';
import { Category } from './category.entity';
import { Brand } from './brand.entity';
import { ProductAttribute } from './product-attribute.entity';
import { Collection } from './collection.entity';
/**
 * Product - Category [Many to Many Relation]
 * Product - Brand [Many to Many Relation]
 */
@Entity()
export class Product extends CustomBaseEntity {
  @Column()
  @Index()
  name: string;

  @Column({ nullable: true })
  @Index()
  genericNameId: number;

  @Column({ unique: true })
  slug: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Index()
  @Column({ nullable: true })
  brandId: number;

  @Index()
  @Column({ nullable: true })
  collectionId: number;

  @Index()
  @Column({ nullable: false })
  categoryId: number;

  @Column({ nullable: true })
  imagePath: string | null;

  @Column({ nullable: true })
  imageUrl: string | null;

  @Column({ nullable: true })
  youtubeInfo: string;

  @Column({ nullable: true })
  reason: string;

  @Column()
  @Index()
  status: string;

  @Column({ default: false })
  @Index()
  isActive: boolean;

  @Column({ nullable: true })
  @Index()
  type: string | null; // Defines the type of Product such as singleselect or multiselect

  @Column({ default: false })
  @Index()
  isTagged: boolean;

  @Column({ default: false })
  @Index()
  isPublished: boolean;

  @Column({ default: false })
  @Index()
  isFrozen: boolean;

  @Column({ default: false })
  @Index()
  isFragile: boolean;

  @Column({ default: false })
  @Index()
  isLiquid: boolean;

  @Column({ default: false })
  @Index()
  isHygenic: boolean;

  @Column({ nullable: true })
  @Index()
  createdBy: number;

  @Column({ nullable: true })
  @Index()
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

  @ManyToOne(() => GenericName, { nullable: true })
  @JoinColumn({ name: 'genericNameId' })
  genericName: GenericName | null;

  @ManyToOne(() => Category, (category) => category.products, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'categoryId' })
  category: Category;

  @ManyToOne(() => Brand, (brand) => brand.products, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'brandId' })
  brand: Brand;

  @ManyToOne(() => Collection, (collection) => collection.products, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'collectionId' })
  collection: Collection;

  @OneToMany(() => ProductAttribute, (attr) => attr.product, {
    cascade: true,
  })
  productAttributes: ProductAttribute[];
}
