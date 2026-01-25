import { Column, Entity, Index, OneToMany } from 'typeorm';
import { CustomBaseEntity } from './default-entities/custom-base.entity';
import { AttributeValue } from './attribute-value.entity';

@Entity()
export class Attribute extends CustomBaseEntity {
  @Column()
  @Index()
  name: string;

  @Column({ unique: true })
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

  @OneToMany(() => AttributeValue, (attributeValue) => attributeValue.attribute)
  attributeValues: AttributeValue[];
}
