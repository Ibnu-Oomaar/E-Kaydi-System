import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  ManyToOne,
  OneToOne,
  JoinColumn,
} from 'typeorm';

import { WarehouseEntity } from '../../warehouse/warehouseManagement/warehouse.entity';
import { WarehouseTransferEntity } from '../warehouseTransfers/transfer.entity';

export enum TransferRequestStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  CANCELLED = 'cancelled',
  CONVERTED = 'converted',
}

@Entity('transfer_requests')
@Index(['request_number'], { unique: true })
@Index(['source_warehouse_id'])
@Index(['destination_warehouse_id'])
@Index(['status'])
@Index(['requested_by'])
export class TransferRequestEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  request_number: string;

  @Column({ type: 'uuid' })
  source_warehouse_id: string;

  @ManyToOne(
    () => WarehouseEntity,
    (warehouse) => warehouse.outgoingTransferRequests,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'source_warehouse_id' })
  sourceWarehouse: WarehouseEntity;

  @Column({ type: 'uuid' })
  destination_warehouse_id: string;

  @ManyToOne(
    () => WarehouseEntity,
    (warehouse) => warehouse.incomingTransferRequests,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'destination_warehouse_id' })
  destinationWarehouse: WarehouseEntity;

  @Column({ type: 'text', nullable: true })
  reason: string | null;

  @Column({ type: 'text', nullable: true })
  notes: string | null;

  @Column({
    type: 'enum',
    enum: TransferRequestStatus,
    default: TransferRequestStatus.PENDING,
  })
  status: TransferRequestStatus;

  @Column({ type: 'uuid' })
  requested_by: string;

  @Column({ type: 'uuid', nullable: true })
  reviewed_by: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  reviewed_at: Date | null;

  @Column({ type: 'text', nullable: true })
  rejection_reason: string | null;

  @Column({ type: 'uuid', nullable: true })
  warehouse_transfer_id: string | null;

  @OneToOne(
    () => WarehouseTransferEntity,
    (transfer) => transfer.transferRequest,
    {
      nullable: true,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'warehouse_transfer_id' })
  warehouseTransfer: WarehouseTransferEntity | null;

  @Column({ type: 'timestamptz', nullable: true })
  converted_at: Date | null;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}