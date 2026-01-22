import {
    Entity,
    Column,
    ManyToOne,
    OneToMany,
    JoinColumn,
} from 'typeorm';
import { Product } from './product.entity';
import { CustomBaseEntity } from './default-entities/custom-base.entity';

@Entity()
export class Category extends CustomBaseEntity {
    @Column()
    name: string;

    @Column({ nullable: true })
    tag: string;

    @Column({ unique: true })
    slug: string;

    @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
    commission: number;

    @Column({ nullable: true })
    imagePath: string;

    @Column({ nullable: true })
    imageUrl: string;

    @Column({ name: 'parentId', nullable: true })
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
    isPopular: boolean;

    @Column({ nullable: true })
    isForMedicine: boolean;

    @Column({ default: true })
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
