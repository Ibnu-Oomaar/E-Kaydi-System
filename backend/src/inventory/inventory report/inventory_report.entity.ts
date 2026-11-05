
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { WarehouseEntity } from '../../warehouse/warehouseManagement/warehouse.entity';

export enum InventoryReportType {
  product = 'product',
  category = 'category',
  product_variant = 'product_variant',
  stock = 'stock',
  stock_adjustment = 'stock_adjustment',
  stock_movement = 'stock_movement',
  purchasing = 'purchasing',
  supplier = 'supplier',
  batch_expiry = 'batch_expiry',
  inventory_valuation = 'inventory_valuation',
}

export enum InventoryReportPeriod {
  daily = 'daily',
  weekly = 'weekly',
  monthly = 'monthly',
  yearly = 'yearly',
  custom = 'custom',
}

@Entity('inventory_reports')
@Index(['report_type'])
@Index(['period'])
@Index(['generated_at'])
@Index(['generated_by'])
@Index(['warehouse_id'])
export class InventoryReportEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 150 })
  report_name: string;

  @Column({
    type: 'enum',
    enum: InventoryReportType,
  })
  report_type: InventoryReportType;

  @Column({
    type: 'enum',
    enum: InventoryReportPeriod,
  })
  period: InventoryReportPeriod;

  @Column({ type: 'date' })
  start_date: Date;

  @Column({ type: 'date' })
  end_date: Date;

  @Column({ type: 'uuid' })
  warehouse_id: string;

  @ManyToOne(
    () => WarehouseEntity,
    (warehouse) => warehouse.inventoryReports,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'warehouse_id' })
  warehouse: WarehouseEntity;

  @Column({ type: 'uuid' })
  generated_by: string;

  @Column({ type: 'jsonb', default: () => "'{}'::jsonb" })
  filters: Record<string, unknown>;

  @Column({ type: 'jsonb', default: () => "'{}'::jsonb" })
  report_data: Record<string, unknown>;

  @CreateDateColumn({ type: 'timestamptz' })
  generated_at: Date;
}
