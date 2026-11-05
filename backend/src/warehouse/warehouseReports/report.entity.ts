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

export enum WarehouseReportType {
  WAREHOUSE_OVERVIEW = 'warehouse_overview',
  WAREHOUSE_LOCATIONS = 'warehouse_locations',
  WAREHOUSE_ZONES = 'warehouse_zones',
  WAREHOUSE_TRANSFERS = 'warehouse_transfers',
  TRANSFER_REQUESTS = 'transfer_requests',
  RECEIVING = 'receiving',
  DISPATCH = 'dispatch',
  OPERATIONS = 'operations',
  STAFF = 'staff',
}

export enum WarehouseReportPeriod {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  YEARLY = 'yearly',
  CUSTOM = 'custom',
}

@Entity('warehouse_reports')
@Index(['warehouse_id'])
@Index(['report_type'])
@Index(['period'])
@Index(['generated_at'])
@Index(['generated_by'])
export class WarehouseReportEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 150 })
  report_name: string;

  @Column({
    type: 'enum',
    enum: WarehouseReportType,
  })
  report_type: WarehouseReportType;

  @Column({
    type: 'enum',
    enum: WarehouseReportPeriod,
  })
  period: WarehouseReportPeriod;

  @Column({ type: 'date', nullable: true })
  start_date: Date | null;

  @Column({ type: 'date', nullable: true })
  end_date: Date | null;

  @Column({ type: 'uuid', nullable: true })
  warehouse_id: string | null;

  @ManyToOne(
    () => WarehouseEntity,
    (warehouse) => warehouse.reports,
    {
      nullable: true,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'warehouse_id' })
  warehouse: WarehouseEntity | null;

  @Column({ type: 'uuid' })
  generated_by: string;

  @Column({ type: 'jsonb', nullable: true })
  filters: Record<string, any> | null;

  @Column({ type: 'jsonb', nullable: true })
  report_data: Record<string, any> | null;

  @CreateDateColumn({ type: 'timestamptz' })
  generated_at: Date;
}