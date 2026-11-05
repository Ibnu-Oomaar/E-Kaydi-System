
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';

import { SupplierEntity } from '../suppliers amanagement/supplier.entity';
import { WarehouseEntity } from '../../warehouse/warehouseManagement/warehouse.entity';

export enum PurchasingStatus {
  draft = 'draft',
  pending = 'pending',
  received = 'received',
  cancelled = 'cancelled',
}

@Entity('purchasings')
@Index('IDX_PURCHASING_SUPPLIER', ['supplier_id'])
@Index('IDX_PURCHASING_WAREHOUSE', ['warehouse_id'])
@Index('UQ_PURCHASING_NUMBER', ['purchase_number'], {
  unique: true,
})
export class PurchasingEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  supplier_id: string;

  @ManyToOne(() => SupplierEntity, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'supplier_id' })
  supplier: SupplierEntity;

  @Column({ type: 'uuid' })
  warehouse_id: string;

  @ManyToOne(
    () => WarehouseEntity,
    (warehouse) => warehouse.purchasings,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'warehouse_id' })
  warehouse: WarehouseEntity;

  @Column({ type: 'varchar', length: 100 })
  purchase_number: string;

  @Column({ type: 'timestamptz' })
  purchase_date: Date;

  @Column({
    type: 'enum',
    enum: PurchasingStatus,
    default: PurchasingStatus.draft,
  })
  status: PurchasingStatus;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    default: 0,
  })
  subtotal: number;

  @Column({
    type: 'decimal',
    precision: 14,
    scale: 2,
    default: 0,
  })
  total: number;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
