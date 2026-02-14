import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  Index,
} from 'typeorm';
import { Institute } from './Institute';
import { User } from './User';
import { TestAssignment } from './TestAssignment';
import { Submission } from './Submission';

export enum Board {
  IGCSE = 'IGCSE',
  IB = 'IB',
  A_LEVELS = 'A-Levels',
  CBSE = 'CBSE',
  ICSE = 'ICSE',
  STATE_BOARD = 'State Board',
}

@Entity('tests')
@Index(['institute_id', 'created_by'])
@Index(['deadline'])
@Index(['is_active', 'deadline'])
export class Test {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  institute_id!: string;

  @Column({ type: 'uuid' })
  created_by!: string;

  @Column({ type: 'varchar', length: 255 })
  subject!: string;

  @Column({
    type: 'enum',
    enum: Board,
  })
  board!: Board;

  @Column({ type: 'varchar', length: 10 })
  year!: string;

  @Column({ type: 'varchar', length: 50 })
  grade!: string;

  @Column({ type: 'varchar', length: 255 })
  chapter!: string;

  @Column({ type: 'text', nullable: true })
  instructions?: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  question_paper_url?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  question_paper_name?: string;

  @Column({ type: 'int' })
  total_marks!: number;

  @Column({ type: 'timestamp' })
  deadline!: Date;

  @Column({ type: 'boolean', default: true })
  is_active!: boolean;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  // Relations
  @ManyToOne(() => Institute, (institute) => institute.tests, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'institute_id' })
  institute!: Institute;

  @ManyToOne(() => User, (user) => user.created_tests, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'created_by' })
  created_by_user!: User;

  @OneToMany(() => TestAssignment, (assignment) => assignment.test)
  assignments!: TestAssignment[];

  @OneToMany(() => Submission, (submission) => submission.test)
  submissions!: Submission[];
}
