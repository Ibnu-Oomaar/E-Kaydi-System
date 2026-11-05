import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { WarehouseEntity } from '../../warehouse/warehouseManagement/warehouse.entity';

export enum WarehouseStaffRole {
  MANAGER = 'manager',
  SUPERVISOR = 'supervisor',
  WORKER = 'worker',
  RECEIVER = 'receiver',
  DISPATCHER = 'dispatcher',
}

export enum WarehouseStaffStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
}

@Entity('warehouse_staff')
@Index(['warehouse_id'])
@Index(['user_id'])
@Index(['warehouse_id', 'user_id'], { unique: true })
@Index(['role'])
@Index(['status'])
export class WarehouseStaffEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  warehouse_id: string;

  @ManyToOne(
    () => WarehouseEntity,
    (warehouse) => warehouse.staff,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'warehouse_id' })
  warehouse: WarehouseEntity;

  @Column({ type: 'uuid' })
  user_id: string;

  @Column({
    type: 'enum',
    enum: WarehouseStaffRole,
    default: WarehouseStaffRole.WORKER,
  })
  role: WarehouseStaffRole;

  @Column({
    type: 'enum',
    enum: WarehouseStaffStatus,
    default: WarehouseStaffStatus.ACTIVE,
  })
  status: WarehouseStaffStatus;

  @Column({ type: 'date', nullable: true })
  assigned_date: Date | null;

  @Column({ type: 'date', nullable: true })
  end_date: Date | null;

  @Column({ type: 'text', nullable: true })
  notes: string | null;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}