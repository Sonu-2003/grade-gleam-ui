import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Test } from './Test';
import { User } from './User';

export enum SubmissionStatus {
  NOT_SUBMITTED = 'not_submitted',
  SUBMITTED = 'submitted',
  EVALUATED = 'evaluated',
}

@Entity('submissions')
@Index(['test_id', 'student_id'], { unique: true })
@Index(['student_id', 'status'])
@Index(['test_id', 'status'])
export class Submission {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  test_id!: string;

  @Column({ type: 'uuid' })
  student_id!: string;

  @Column({
    type: 'enum',
    enum: SubmissionStatus,
    default: SubmissionStatus.NOT_SUBMITTED,
  })
  status!: SubmissionStatus;

  @Column({ type: 'varchar', length: 500, nullable: true })
  answer_pdf_url?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  answer_pdf_name?: string;

  @Column({ type: 'timestamp', nullable: true })
  submitted_at?: Date;

  @Column({ type: 'int', nullable: true })
  marks_obtained?: number;

  @Column({ type: 'text', nullable: true })
  remarks?: string;

  @Column({ type: 'uuid', nullable: true })
  evaluated_by?: string;

  @Column({ type: 'timestamp', nullable: true })
  evaluated_at?: Date;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  // Relations
  @ManyToOne(() => Test, (test) => test.submissions, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'test_id' })
  test!: Test;

  @ManyToOne(() => User, (user) => user.submissions, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'student_id' })
  student!: User;

  @ManyToOne(() => User, (user) => user.evaluated_submissions, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  @JoinColumn({ name: 'evaluated_by' })
  evaluated_by_user?: User;
}
