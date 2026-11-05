
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';

import { ProductEntity } from '../product management/product.entity';
import { ProductVariant } from '../product_Variant magament/product_Variant.entity';
import { WarehouseEntity } from '../../warehouse/warehouseManagement/warehouse.entity';

export enum StockMovementType {
  stock_in = 'stock_in',
  stock_out = 'stock_out',
  transfer_in = 'transfer_in',
  transfer_out = 'transfer_out',
  adjustment_in = 'adjustment_in',
  adjustment_out = 'adjustment_out',
  sale = 'sale',
  purchase_return = 'purchase_return',
}

@Entity('stock_movements')
@Index('IDX_STOCK_MOVEMENT_PRODUCT', ['product_id'])
@Index('IDX_STOCK_MOVEMENT_WAREHOUSE', ['warehouse_id'])
@Index('IDX_STOCK_MOVEMENT_CREATED_AT', ['created_at'])
export class StockMovementEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  product_id: string;

  @ManyToOne(() => ProductEntity, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'product_id' })
  product: ProductEntity;

  @Column({ type: 'uuid', nullable: true })
  variant_id: string | null;

  @ManyToOne(() => ProductVariant, {
    nullable: true,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'variant_id' })
  variant: ProductVariant | null;

  @Column({ type: 'uuid' })
  warehouse_id: string;

  @ManyToOne(
    () => WarehouseEntity,
    (warehouse) => warehouse.stockMovements,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'warehouse_id' })
  warehouse: WarehouseEntity;

  @Column({
    type: 'enum',
    enum: StockMovementType,
  })
  movement_type: StockMovementType;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
  })
  quantity: number;

  @Column({ type: 'varchar', length: 100 })
  reference_type: string;

  @Column({ type: 'uuid', nullable: true })
  reference_id: string | null;

  @Column({ type: 'uuid' })
  created_by: string;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;
}
