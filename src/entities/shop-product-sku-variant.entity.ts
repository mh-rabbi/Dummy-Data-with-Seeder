import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { CustomBaseEntity } from './default-entities/custom-base.entity';

import { ShopProductSKU } from './shop-product-sku.entity';
import { Attribute } from './attribute.entity';
import { AttributeValue } from './attribute-value.entity';

@Entity()
export class ShopProductSKUVariant extends CustomBaseEntity {
  @Column({ nullable: false })
  @Index()
  shopProductSkuId: number;

  @Column({ nullable: false })
  @Index()
  attributeId: number;

  @Column({ nullable: false })
  @Index()
  attributeValueId: number;

  @Column({ default: true })
  @Index()
  isActive: boolean;

  @Column({ nullable: true })
  createdBy: number;

  @Column({ type: 'varchar', length: 250, nullable: true })
  creatorName: string;

  @ManyToOne(() => ShopProductSKU, (sku) => sku.skuVariants, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'shopProductSkuId' })
  shopProductSku: ShopProductSKU;

  @ManyToOne(() => Attribute)
  @JoinColumn({ name: 'attributeId' })
  attribute: Attribute;

  @ManyToOne(() => AttributeValue)
  @JoinColumn({ name: 'attributeValueId' })
  attributeValue: AttributeValue;
}
