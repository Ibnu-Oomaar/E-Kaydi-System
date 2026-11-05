
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ProductEntity } from '../product management/product.entity';
import { OneToMany } from 'typeorm';
import { POSSaleItemEntity } from '../../pos/sales_items/sales_items.entity';

export enum ProductVariantStatus {
  active = 'active',
  in_active = 'in_active',
}

@Entity('product_variants')
export class ProductVariant {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  product_id: string;

  @ManyToOne(() => ProductEntity, (product) => product.variants, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'product_id' })
  product: ProductEntity;

  @Column({ type: 'varchar', length: 150 })
  variant_name: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  sku: string;

  @Column({ type: 'jsonb', nullable: true })
  attributes: Record<string, any> | null;

  @Column({
    type: 'enum',
    enum: ProductVariantStatus,
    default: ProductVariantStatus.active,
  })
  status: ProductVariantStatus;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;

  @OneToMany(() => POSSaleItemEntity, (saleItem) => saleItem.variant)
  posSaleItems: POSSaleItemEntity[];
}
