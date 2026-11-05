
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
import { WarehouseTransferEntity } from '../../warehouse/warehouseTransfers/transfer.entity';

export enum ReceivingStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  REJECTED = 'rejected',
  CANCELLED = 'cancelled',
}

export enum ReceivingSourceType {
  PURCHASE = 'purchase',
  TRANSFER = 'transfer',
  RETURN = 'return',
}

@Entity('receivings')
@Index(['receiving_number'], { unique: true })
@Index(['warehouse_id'])
@Index(['warehouse_transfer_id'])
@Index(['status'])
@Index(['received_at'])
export class ReceivingEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  receiving_number: string;

  @Column({
    type: 'enum',
    enum: ReceivingSourceType,
  })
  source_type: ReceivingSourceType;

  // Warehouse relationship
  @Column({ type: 'uuid' })
  warehouse_id: string;

  @ManyToOne(
    () => WarehouseEntity,
    (warehouse) => warehouse.receivings,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'warehouse_id' })
  warehouse: WarehouseEntity;

  // Warehouse Transfer relationship
  @Column({ type: 'uuid', nullable: true })
  warehouse_transfer_id: string | null;

  @ManyToOne(
    () => WarehouseTransferEntity,
    (transfer) => transfer.receivings,
    {
      nullable: true,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'warehouse_transfer_id' })
  warehouseTransfer: WarehouseTransferEntity | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  reference_number: string | null;

  @Column({ type: 'text', nullable: true })
  notes: string | null;

  @Column({
    type: 'enum',
    enum: ReceivingStatus,
    default: ReceivingStatus.PENDING,
  })
  status: ReceivingStatus;

  @Column({ type: 'uuid' })
  received_by: string;

  @Column({ type: 'timestamptz', nullable: true })
  received_at: Date | null;

  @Column({ type: 'uuid', nullable: true })
  inspected_by: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  inspected_at: Date | null;

  @Column({ type: 'text', nullable: true })
  inspection_notes: string | null;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
