import {
    Column,
    Entity,
} from 'typeorm';
import { CustomBaseEntity } from './default-entities/custom-base.entity';

@Entity()
export class GenericName extends CustomBaseEntity {
    @Column()
    name: string;

    @Column({ type: 'text', nullable: true })
    introduction: string;

    @Column({ type: 'text', nullable: true })
    benefits: string;

    @Column({ default: false })
    isPrescribed: boolean;

    @Column({ default: false })
    isFrozen: boolean;

    @Column({ default: false })
    isAntibiotic: boolean;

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
