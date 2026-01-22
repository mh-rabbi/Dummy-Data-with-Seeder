import {
    Column,
    Entity,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { GenericName } from './generic-name.entity';
import { CustomBaseEntity } from './default-entities/custom-base.entity';

@Entity()
export class GenericNameFAQ extends CustomBaseEntity {
    @ManyToOne(() => GenericName, (genericName) => genericName.faqs)
    @JoinColumn({ name: 'genericNameId' })
    genericName: GenericName;

    @Column()
    genericNameId: number;

    @Column({ type: 'text' })
    question: string;

    @Column({ type: 'text' })
    answer: string;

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
}
