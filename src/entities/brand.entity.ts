import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany } from 'typeorm';
import { GenericName } from './generic-name.entity';
import { Collection } from './collection.entity';

@Entity()
export class Brand {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    dosageForm: string;

    @Column()
    strength: string;

    @Column('decimal')
    price: number;

    @Column()
    availability: string;

    @Column({ default: false })
    prescriptionRequired: boolean;

    @ManyToOne(() => GenericName, (genericName) => genericName.brands)
    genericName: GenericName;

    @ManyToMany(() => Collection, (collection) => collection.brands)
    collections: Collection[];
}
