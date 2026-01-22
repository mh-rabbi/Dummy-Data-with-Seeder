import {
    Entity,
    Column,
    OneToMany,
} from 'typeorm';
import { Product } from './product.entity';
import { CustomBaseEntity } from './default-entities/custom-base.entity';

@Entity()
export class Collection extends CustomBaseEntity {
    @Column()
    name: string;

    @Column({ unique: true })
    slug: string;

    @Column({ nullable: true })
    imagePath: string;

    @Column({ nullable: true })
    imageUrl: string;

    @Column({ nullable: true })
    sequenceNo: number;

    @Column({ default: true })
    isActive: boolean;

    @Column({ nullable: true })
    type: string;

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

    @OneToMany(() => Product, (product) => product.collection)
    products: Product[];
}
