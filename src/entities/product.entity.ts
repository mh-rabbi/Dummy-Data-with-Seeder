import {
    Entity,
    Column,
    ManyToOne,
} from 'typeorm';
import { Category } from './category.entity';
import { Brand } from './brand.entity';
import { Collection } from './collection.entity';
import { CustomBaseEntity } from './default-entities/custom-base.entity';

@Entity()
export class Product extends CustomBaseEntity {
    @Column()
    name: string;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    price: number;

    @ManyToOne(() => Category, (category) => category.products)
    category: Category;

    @ManyToOne(() => Brand, (brand) => brand.products)
    brand: Brand;

    @ManyToOne(() => Collection, (collection) => collection.products)
    collection: Collection;
}
