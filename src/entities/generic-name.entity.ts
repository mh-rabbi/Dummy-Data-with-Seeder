import { Entity, PrimaryGeneratedColumn, Column, OneToMany, OneToOne, ManyToOne, ManyToMany, JoinTable } from 'typeorm';
import { Category } from './category.entity';
import { GenericNameSafetyAdvice } from './generic-name-safety-advice.entity';
import { GenericNameFAQ } from './generic-name-faq.entity';
import { Brand } from './brand.entity';
import { Collection } from './collection.entity';

@Entity()
export class GenericName {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ type: 'text' })
    description: string;

    @Column()
    drugClass: string;

    @Column({ type: 'text' })
    indications: string;

    @Column()
    dosageForms: string;

    @Column()
    strengths: string;

    @Column()
    routeOfAdministration: string;

    @Column()
    approvalStatus: string;

    @ManyToOne(() => Category, (category) => category.genericNames)
    category: Category;

    @OneToOne(() => GenericNameSafetyAdvice, (safetyAdvice) => safetyAdvice.genericName)
    safetyAdvice: GenericNameSafetyAdvice;

    @OneToMany(() => GenericNameFAQ, (faq) => faq.genericName)
    faqs: GenericNameFAQ[];

    @OneToMany(() => Brand, (brand) => brand.genericName)
    brands: Brand[];

    @ManyToMany(() => Collection, (collection) => collection.genericNames)
    collections: Collection[];
}
