import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Test } from './Test';
import { Batch } from './Batch';
import { User } from './User';

@Entity('test_assignments')
@Index(['test_id', 'batch_id'], { unique: true, where: 'batch_id IS NOT NULL' })
@Index(['test_id', 'student_id'], { unique: true, where: 'student_id IS NOT NULL' })
export class TestAssignment {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  test_id!: string;

  @Column({ type: 'uuid', nullable: true })
  batch_id?: string;

  @Column({ type: 'uuid', nullable: true })
  student_id?: string;

  @CreateDateColumn()
  assigned_at!: Date;

  // Relations
  @ManyToOne(() => Test, (test) => test.assignments, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'test_id' })
  test!: Test;

  @ManyToOne(() => Batch, (batch) => batch.test_assignments, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'batch_id' })
  batch?: Batch;

  @ManyToOne(() => User, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'student_id' })
  student?: User;
}
