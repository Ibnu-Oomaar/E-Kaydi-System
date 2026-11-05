import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  ManyToOne,
  OneToMany,
  OneToOne,
  JoinColumn,
} from 'typeorm';

import { WarehouseEntity } from '../../warehouse/warehouseManagement/warehouse.entity';
import { TransferRequestEntity } from '../TransferRequests/transfer_request.entity';
import { DispatchEntity } from '../dispatchManagement/dispatch.entity';
import { ReceivingEntity } from '../receivingManagement/receiving.entity';

export enum WarehouseTransferStatus {
  DRAFT = 'draft',
  PENDING = 'pending',
  APPROVED = 'approved',
  IN_TRANSIT = 'in_transit',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  REJECTED = 'rejected',
}

@Entity('warehouse_transfers')
@Index(['transfer_number'], { unique: true })
@Index(['source_warehouse_id'])
@Index(['destination_warehouse_id'])
@Index(['status'])
export class WarehouseTransferEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  transfer_number: string;

  @Column({ type: 'uuid' })
  source_warehouse_id: string;

  @ManyToOne(
    () => WarehouseEntity,
    (warehouse) => warehouse.outgoingTransfers,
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
    (warehouse) => warehouse.incomingTransfers,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'destination_warehouse_id' })
  destinationWarehouse: WarehouseEntity;

  @Column({ type: 'text', nullable: true })
  notes: string | null;

  @Column({
    type: 'enum',
    enum: WarehouseTransferStatus,
    default: WarehouseTransferStatus.DRAFT,
  })
  status: WarehouseTransferStatus;

  @Column({ type: 'uuid' })
  created_by: string;

  @Column({ type: 'uuid', nullable: true })
  approved_by: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  approved_at: Date | null;

  @Column({ type: 'timestamptz', nullable: true })
  completed_at: Date | null;

  @OneToOne(
    () => TransferRequestEntity,
    (request) => request.warehouseTransfer,
  )
  transferRequest: TransferRequestEntity | null;

  @OneToMany(() => DispatchEntity, (dispatch) => dispatch.warehouseTransfer)
  dispatches: DispatchEntity[];

  @OneToMany(() => ReceivingEntity, (receiving) => receiving.warehouseTransfer)
  receivings: ReceivingEntity[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}