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

export enum WarehouseOperationType {
  RECEIVING = 'receiving',
  DISPATCH = 'dispatch',
  PUTAWAY = 'putaway',
  PICKING = 'picking',
  PACKING = 'packing',
  STOCK_COUNT = 'stock_count',
  RELOCATION = 'relocation',
}

export enum WarehouseOperationStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

@Entity('warehouse_operations')
@Index(['operation_number'], { unique: true })
@Index(['warehouse_id'])
@Index(['operation_type'])
@Index(['status'])
@Index(['started_at'])
export class WarehouseOperationEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  operation_number: string;

  @Column({
    type: 'enum',
    enum: WarehouseOperationType,
  })
  operation_type: WarehouseOperationType;

  @Column({ type: 'uuid' })
  warehouse_id: string;

  @ManyToOne(
    () => WarehouseEntity,
    (warehouse) => warehouse.operations,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'warehouse_id' })
  warehouse: WarehouseEntity;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({
    type: 'enum',
    enum: WarehouseOperationStatus,
    default: WarehouseOperationStatus.PENDING,
  })
  status: WarehouseOperationStatus;

  @Column({ type: 'uuid' })
  assigned_to: string;

  @Column({ type: 'uuid' })
  created_by: string;

  @Column({ type: 'timestamptz', nullable: true })
  started_at: Date | null;

  @Column({ type: 'timestamptz', nullable: true })
  completed_at: Date | null;

  @Column({ type: 'text', nullable: true })
  notes: string | null;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}