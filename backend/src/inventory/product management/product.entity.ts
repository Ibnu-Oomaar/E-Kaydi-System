
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';

import { Category } from '@app/inventory/category managment/category.entity';
import { ProductVariant } from '@app/inventory/product_Variant magament/product_Variant.entity';
import { POSSaleItemEntity } from '../../pos/sales_items/sales_items.entity';

export enum ProductStatus {
  active = 'active',
  in_active = 'in_active',
}

@Entity('products')
export class ProductEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 150 })
  name: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  sku: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'uuid' })
  category_id: string;

  @ManyToOne(() => Category, (category) => category.products, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'category_id' })
  category: Category;

  @Column({ type: 'varchar', length: 100, nullable: true })
  brand: string | null;

  @Column({ type: 'varchar', length: 50 })
  unit: string;

  @Column({ type: 'varchar', nullable: true })
  image: string | null;

  @Column({
    type: 'enum',
    enum: ProductStatus,
    default: ProductStatus.active,
  })
  status: ProductStatus;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;

  @OneToMany(
    () => ProductVariant,
    (productVariant) => productVariant.product,
  )
  variants: ProductVariant[];

  @OneToMany(() => POSSaleItemEntity, (saleItem) => saleItem.product)
  posSaleItems: POSSaleItemEntity[];
}
