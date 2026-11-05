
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

export enum DispatchStatus {
  PENDING = 'pending',
  PREPARING = 'preparing',
  DISPATCHED = 'dispatched',
  IN_TRANSIT = 'in_transit',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
}

export enum DispatchType {
  TRANSFER = 'transfer',
  SALE = 'sale',
  RETURN = 'return',
  OTHER = 'other',
}

@Entity('dispatches')
@Index(['dispatch_number'], { unique: true })
@Index(['warehouse_id'])
@Index(['warehouse_transfer_id'])
@Index(['status'])
@Index(['dispatched_at'])
export class DispatchEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  dispatch_number: string;

  @Column({
    type: 'enum',
    enum: DispatchType,
  })
  dispatch_type: DispatchType;

  // Warehouse relationship
  @Column({ type: 'uuid' })
  warehouse_id: string;

  @ManyToOne(
    () => WarehouseEntity,
    (warehouse) => warehouse.dispatches,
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
    (transfer) => transfer.dispatches,
    {
      nullable: true,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'warehouse_transfer_id' })
  warehouseTransfer: WarehouseTransferEntity | null;

  @Column({ type: 'varchar', length: 150, nullable: true })
  destination_name: string | null;

  @Column({ type: 'text', nullable: true })
  destination_address: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  reference_number: string | null;

  @Column({ type: 'text', nullable: true })
  notes: string | null;

  @Column({
    type: 'enum',
    enum: DispatchStatus,
    default: DispatchStatus.PENDING,
  })
  status: DispatchStatus;

  @Column({ type: 'uuid' })
  prepared_by: string;

  @Column({ type: 'uuid', nullable: true })
  dispatched_by: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  dispatched_at: Date | null;

  @Column({ type: 'timestamptz', nullable: true })
  delivered_at: Date | null;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
