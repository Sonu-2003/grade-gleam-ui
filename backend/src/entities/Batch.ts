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

@Entity('batches')
@Index(['institute_id', 'name'], { unique: true })
export class Batch {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  institute_id!: string;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  // Relations
  @ManyToOne(() => Institute, (institute) => institute.batches, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'institute_id' })
  institute!: Institute;

  @OneToMany(() => User, (user) => user.batch)
  students!: User[];

  @OneToMany(() => TestAssignment, (assignment) => assignment.batch)
  test_assignments!: TestAssignment[];
}
