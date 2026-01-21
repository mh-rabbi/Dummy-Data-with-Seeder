import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable } from 'typeorm';
import { GenericName } from './generic-name.entity';
import { Brand } from './brand.entity';

@Entity()
export class Collection {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @ManyToMany(() => GenericName, (genericName) => genericName.collections)
    @JoinTable()
    genericNames: GenericName[];

    @ManyToMany(() => Brand, (brand) => brand.collections)
    @JoinTable()
    brands: Brand[];
}
