import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { CustomBaseEntity } from './default-entities/custom-base.entity';
import { Attribute } from './attribute.entity';

@Entity()
export class AttributeValue extends CustomBaseEntity {
  @Column()
  @Index()
  attributeId: number;

  @Column()
  name: string;

  @Column()
  slug: string;

  @Column({ default: true })
  @Index()
  isActive: boolean;

  @Column({ nullable: true })
  createdBy: number;

  @Column({ nullable: true })
  updatedBy: number;

  @Column({ type: 'varchar', length: 250, nullable: true })
  creatorName: string;

  @Column({ type: 'varchar', length: 250, nullable: true })
  updaterName: string;

  @ManyToOne(() => Attribute, (attribute) => attribute.attributeValues)
  @JoinColumn({ name: 'attributeId' })
  attribute: Attribute;
}
