import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { GenericName } from './generic-name.entity';

@Entity()
export class GenericNameFAQ {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    question: string;

    @Column({ type: 'text' })
    answer: string;

    @Column()
    contributorDetails: string;

    @ManyToOne(() => GenericName, (genericName) => genericName.faqs)
    genericName: GenericName;
}
