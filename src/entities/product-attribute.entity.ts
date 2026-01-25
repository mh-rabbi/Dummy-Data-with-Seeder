import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { CustomBaseEntity } from './default-entities/custom-base.entity';
import { Product } from './product.entity';
import { Attribute } from './attribute.entity';

@Entity()
export class ProductAttribute extends CustomBaseEntity {
  @Column({ nullable: false })
  @Index()
  productId: number;

  @Column({ nullable: false })
  @Index()
  attributeId: number;

  @Column({ default: true })
  @Index()
  isActive: boolean;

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

  @ManyToOne(() => Product, (product) => product.productAttributes, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'productId' })
  product: Product;

  @ManyToOne(() => Attribute)
  @JoinColumn({ name: 'attributeId' })
  attribute: Attribute;
}
