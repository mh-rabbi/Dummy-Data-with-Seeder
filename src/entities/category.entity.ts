import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne } from 'typeorm';
import { GenericName } from './generic-name.entity';

@Entity()
export class Category {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @OneToMany(() => GenericName, (genericName) => genericName.category)
    genericNames: GenericName[];

    @ManyToOne(() => Category, (category) => category.subCategories, { nullable: true })
    parentCategory: Category;

    @OneToMany(() => Category, (category) => category.parentCategory)
    subCategories: Category[];
}
