import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { BusinessEntity } from '../../businesses/business.entity';
import { POSSaleEntity } from '../sales/sales.entity';

export enum POSDiscountType {
  PERCENTAGE = 'percentage',
  FIXED_AMOUNT = 'fixed_amount',
}

export enum POSDiscountStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

@Entity('pos_discounts')
@Index(['business_id', 'discount_code'], { unique: true })
@Index(['business_id', 'status'])
@Check('CHK_POS_DISCOUNT_VALUE_POSITIVE', '"value" > 0')
@Check(
  'CHK_POS_PERCENTAGE_DISCOUNT_MAX',
  `"discount_type" <> 'percentage' OR "value" <= 100`,
)
export class POSDiscountEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  business_id: string;

  @ManyToOne(() => BusinessEntity, (business) => business.posDiscounts, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'business_id' })
  business: BusinessEntity;

  @Column({ type: 'varchar', length: 150 })
  name: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  discount_code: string | null;

  @Column({
    type: 'enum',
    enum: POSDiscountType,
  })
  discount_type: POSDiscountType;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  value: number;

  @Column({ type: 'timestamptz', nullable: true })
  starts_at: Date | null;

  @Column({ type: 'timestamptz', nullable: true })
  ends_at: Date | null;

  @Column({
    type: 'enum',
    enum: POSDiscountStatus,
    default: POSDiscountStatus.ACTIVE,
  })
  status: POSDiscountStatus;

  @ManyToMany(() => POSSaleEntity, (sale) => sale.discounts)
  sales: POSSaleEntity[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}