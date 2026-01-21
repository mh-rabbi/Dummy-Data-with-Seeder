import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from 'typeorm';
import { GenericName } from './generic-name.entity';

@Entity()
export class GenericNameSafetyAdvice {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'text' })
    contraindications: string;

    @Column({ type: 'text' })
    warnings: string;

    @Column({ type: 'text' })
    sideEffects: string;

    @Column({ type: 'text' })
    interactions: string;

    @Column({ type: 'text' })
    pregnancyGuidance: string;

    @Column({ type: 'text' })
    overdoseInfo: string;

    @OneToOne(() => GenericName, (genericName) => genericName.safetyAdvice)
    @JoinColumn()
    genericName: GenericName;
}
