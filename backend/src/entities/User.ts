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
import { Batch } from './Batch';
import { Test } from './Test';
import { Submission } from './Submission';
import { Notification } from './Notification';
import { RefreshToken } from './RefreshToken';
import { AuditLog } from './AuditLog';

export enum UserRole {
  STUDENT = 'student',
  TEACHER = 'teacher',
  INSTITUTE_ADMIN = 'institute_admin',
}

@Entity('users')
@Index(['email', 'institute_id'], { unique: true })
@Index(['institute_id', 'role'])
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  institute_id!: string;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'varchar', length: 255 })
  email!: string;

  @Column({ type: 'varchar', length: 255 })
  password_hash!: string;

  @Column({
    type: 'enum',
    enum: UserRole,
  })
  role!: UserRole;

  @Column({ type: 'varchar', length: 500, nullable: true })
  avatar_url?: string;

  @Column({ type: 'uuid', nullable: true })
  batch_id?: string;

  @Column({ type: 'boolean', default: true })
  is_active!: boolean;

  @Column({ type: 'boolean', default: false })
  email_verified!: boolean;

  @Column({ type: 'timestamp', nullable: true })
  last_login?: Date;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  // Relations
  @ManyToOne(() => Institute, (institute) => institute.users, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'institute_id' })
  institute!: Institute;

  @ManyToOne(() => Batch, (batch) => batch.students, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  @JoinColumn({ name: 'batch_id' })
  batch?: Batch;

  @OneToMany(() => Test, (test) => test.created_by_user)
  created_tests!: Test[];

  @OneToMany(() => Submission, (submission) => submission.student)
  submissions!: Submission[];

  @OneToMany(() => Submission, (submission) => submission.evaluated_by_user)
  evaluated_submissions!: Submission[];

  @OneToMany(() => Notification, (notification) => notification.user)
  notifications!: Notification[];

  @OneToMany(() => RefreshToken, (token) => token.user)
  refresh_tokens!: RefreshToken[];

  @OneToMany(() => AuditLog, (auditLog) => auditLog.user)
  audit_logs!: AuditLog[];
}
