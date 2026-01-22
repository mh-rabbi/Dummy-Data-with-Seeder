import {
    Column,
    Entity,
    OneToOne,
    JoinColumn,
} from 'typeorm';
import { GenericName } from './generic-name.entity';
import { CustomBaseEntity } from './default-entities/custom-base.entity';

@Entity()
export class GenericNameSafetyAdvice extends CustomBaseEntity {
    @OneToOne(() => GenericName, (genericName) => genericName.safetyAdvice)
    @JoinColumn({ name: 'genericNameId' })
    genericName: GenericName;

    @Column()
    genericNameId: number;

    @Column()
    safetyAdviceId: number;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ nullable: true })
    imagePath: string;

    @Column({ nullable: true })
    imageUrl: string;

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
