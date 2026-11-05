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
  UpdateDateColumn,
} from 'typeorm';
import { BusinessEntity } from '../../businesses/business.entity';
import { UserEntity } from '../../users/user.entity';
import { POSSaleEntity } from '../sales/sales.entity';
import { POSSaleItemEntity } from '../sales_items/sales_items.entity';

export enum POSReturnStatus {
  REQUESTED = 'requested',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  COMPLETED = 'completed',
}

export enum POSReturnItemDisposition {
  PENDING_INSPECTION = 'pending_inspection',
  RESTOCK = 'restock',
  NOT_FOR_RESALE = 'not_for_resale',
}

@Entity('pos_returns')
@Index(['business_id', 'return_number'], { unique: true })
@Index(['sale_id', 'created_at'])
@Check('CHK_POS_RETURN_AMOUNT_NON_NEGATIVE', '"refund_amount" >= 0')
@Check(
  'CHK_POS_RETURN_REVIEW_STATE',
  `"status" = 'requested' OR "reviewed_by_id" IS NOT NULL`,
)
@Check(
  'CHK_POS_RETURN_COMPLETION_STATE',
  `"status" <> 'completed' OR "completed_at" IS NOT NULL`,
)
export class POSReturnEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  business_id: string;

  @ManyToOne(() => BusinessEntity, (business) => business.posReturns, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'business_id' })
  business: BusinessEntity;

  @Column({ type: 'uuid' })
  sale_id: string;

  @ManyToOne(() => POSSaleEntity, (sale) => sale.returns, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'sale_id' })
  sale: POSSaleEntity;

  @Column({ type: 'varchar', length: 100 })
  return_number: string;

  @Column({
    type: 'enum',
    enum: POSReturnStatus,
    default: POSReturnStatus.REQUESTED,
  })
  status: POSReturnStatus;

  @Column({ type: 'uuid' })
  requested_by_id: string;

  @ManyToOne(() => UserEntity, (user) => user.posReturnsRequested, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'requested_by_id' })
  requestedBy: UserEntity;

  @Column({ type: 'uuid', nullable: true })
  reviewed_by_id: string | null;

  @ManyToOne(() => UserEntity, (user) => user.posReturnsReviewed, {
    nullable: true,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'reviewed_by_id' })
  reviewedBy: UserEntity | null;

  @Column({ type: 'decimal', precision: 14, scale: 2, default: 0 })
  refund_amount: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  refund_method: string | null;

  @Column({ type: 'text' })
  reason: string;

  @Column({ type: 'timestamptz', nullable: true })
  completed_at: Date | null;

  @OneToMany(() => POSReturnItemEntity, (item) => item.posReturn)
  items: POSReturnItemEntity[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}

@Entity('pos_return_items')
@Index(['return_id', 'sale_item_id'], { unique: true })
@Check('CHK_POS_RETURN_ITEM_QUANTITY_POSITIVE', '"quantity" > 0')
export class POSReturnItemEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  return_id: string;

  @ManyToOne(() => POSReturnEntity, (posReturn) => posReturn.items, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'return_id' })
  posReturn: POSReturnEntity;

  @Column({ type: 'uuid' })
  sale_item_id: string;

  @ManyToOne(() => POSSaleItemEntity, (saleItem) => saleItem.returnItems, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'sale_item_id' })
  saleItem: POSSaleItemEntity;

  @Column({ type: 'decimal', precision: 12, scale: 3 })
  quantity: number;

  @Column({
    type: 'enum',
    enum: POSReturnItemDisposition,
    default: POSReturnItemDisposition.PENDING_INSPECTION,
  })
  disposition: POSReturnItemDisposition;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;
}