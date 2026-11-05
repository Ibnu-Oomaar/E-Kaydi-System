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

export enum WarehouseLocationStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

@Entity('warehouse_locations')
@Index(['warehouse_id'])
@Index(['code', 'warehouse_id'], { unique: true })
@Index(['status'])
export class WarehouseLocationEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  warehouse_id: string;

  @ManyToOne(
    () => WarehouseEntity,
    (warehouse) => warehouse.locations,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'warehouse_id' })
  warehouse: WarehouseEntity;

  @Column({ type: 'varchar', length: 150 })
  name: string;

  @Column({ type: 'varchar', length: 50 })
  code: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({
    type: 'enum',
    enum: WarehouseLocationStatus,
    default: WarehouseLocationStatus.ACTIVE,
  })
  status: WarehouseLocationStatus;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}