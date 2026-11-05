import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ProductEntity } from '../../inventory/product management/product.entity';
import { ProductVariant } from '../../inventory/product_Variant magament/product_Variant.entity';
import { StockEntity } from '../../inventory/Stock managment/stock.entity';
import { POSSaleEntity } from '../sales/sales.entity';
import { POSReturnItemEntity } from '../Returns & Refunds/Returns & Refunds.entity';

@Entity('pos_sale_items')
@Index(['sale_id', 'line_number'], { unique: true })
@Index(['product_id'])
@Index(['variant_id'])
@Check('CHK_POS_SALE_ITEM_QUANTITY_POSITIVE', '"quantity" > 0')
@Check('CHK_POS_SALE_ITEM_AMOUNTS_NON_NEGATIVE', '"unit_price" >= 0 AND "discount_amount" >= 0 AND "tax_amount" >= 0 AND "line_total" >= 0')
export class POSSaleItemEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  sale_id: string;

  @ManyToOne(() => POSSaleEntity, (sale) => sale.items, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'sale_id' })
  sale: POSSaleEntity;

  @Column({ type: 'integer' })
  line_number: number;

  @Column({ type: 'uuid' })
  product_id: string;

  @ManyToOne(() => ProductEntity, (product) => product.posSaleItems, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'product_id' })
  product: ProductEntity;

  @Column({ type: 'uuid', nullable: true })
  variant_id: string | null;

  @ManyToOne(
    () => ProductVariant,
    (variant) => variant.posSaleItems,
    {
      nullable: true,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'variant_id' })
  variant: ProductVariant | null;

  @Column({ type: 'uuid' })
  stock_id: string;

  @ManyToOne(() => StockEntity, (stock) => stock.posSaleItems, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'stock_id' })
  stock: StockEntity;

  @Column({ type: 'varchar', length: 150 })
  product_name_snapshot: string;

  @Column({ type: 'varchar', length: 100 })
  sku_snapshot: string;

  @Column({ type: 'decimal', precision: 12, scale: 3 })
  quantity: number;

  @Column({ type: 'decimal', precision: 14, scale: 2 })
  unit_price: number;

  @Column({ type: 'decimal', precision: 14, scale: 2, default: 0 })
  discount_amount: number;

  @Column({ type: 'decimal', precision: 14, scale: 2, default: 0 })
  tax_amount: number;

  @Column({ type: 'decimal', precision: 14, scale: 2 })
  line_total: number;

  @OneToMany(() => POSReturnItemEntity, (returnItem) => returnItem.saleItem)
  returnItems: POSReturnItemEntity[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;
}