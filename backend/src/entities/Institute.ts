import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { User } from './User';
import { Test } from './Test';
import { Batch } from './Batch';
import { Notification } from './Notification';
import { AuditLog } from './AuditLog';

export enum SubscriptionPlan {
  STARTER = 'starter',
  PROFESSIONAL = 'professional',
  ENTERPRISE = 'enterprise',
}

export enum SubscriptionStatus {
  TRIAL = 'trial',
  ACTIVE = 'active',
  EXPIRED = 'expired',
  CANCELLED = 'cancelled',
}

@Entity('institutes')
export class Institute {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email!: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  phone?: string;

  @Column({ type: 'text', nullable: true })
  address?: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  logo_url?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  website?: string;

  @Column({
    type: 'enum',
    enum: SubscriptionPlan,
    default: SubscriptionPlan.STARTER,
  })
  subscription_plan!: SubscriptionPlan;

  @Column({
    type: 'enum',
    enum: SubscriptionStatus,
    default: SubscriptionStatus.TRIAL,
  })
  subscription_status!: SubscriptionStatus;

  @Column({ type: 'timestamp', nullable: true })
  trial_ends_at?: Date;

  @Column({ type: 'int', default: 50 })
  max_students!: number;

  @Column({ type: 'int', default: 5 })
  max_teachers!: number;

  @Column({ type: 'int', default: 0 })
  current_students!: number;

  @Column({ type: 'int', default: 0 })
  current_teachers!: number;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  // Relations
  @OneToMany(() => User, (user) => user.institute)
  users!: User[];

  @OneToMany(() => Test, (test) => test.institute)
  tests!: Test[];

  @OneToMany(() => Batch, (batch) => batch.institute)
  batches!: Batch[];

  @OneToMany(() => Notification, (notification) => notification.institute)
  notifications!: Notification[];

  @OneToMany(() => AuditLog, (auditLog) => auditLog.institute)
  audit_logs!: AuditLog[];
}
