import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { POSSaleEntity } from '../sales/sales.entity';

export enum POSPaymentMethod {
  CASH = 'cash',
  CARD = 'card',
  BANK_TRANSFER = 'bank_transfer',
  MOBILE_MONEY = 'mobile_money',
  GIFT_CARD = 'gift_card',
  OTHER = 'other',
}

export enum POSPaymentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  VOIDED = 'voided',
}

@Entity('pos_payments')
@Index(['sale_id', 'created_at'])
@Index(['payment_reference'])
@Check('CHK_POS_PAYMENT_AMOUNT_POSITIVE', '"amount" > 0')
@Check(
  'CHK_POS_COMPLETED_PAYMENT_PROCESSED_AT',
  `"status" <> 'completed' OR "processed_at" IS NOT NULL`,
)
export class POSPaymentEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  sale_id: string;

  @ManyToOne(() => POSSaleEntity, (sale) => sale.payments, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'sale_id' })
  sale: POSSaleEntity;

  @Column({
    type: 'enum',
    enum: POSPaymentMethod,
  })
  method: POSPaymentMethod;

  @Column({
    type: 'enum',
    enum: POSPaymentStatus,
    default: POSPaymentStatus.PENDING,
  })
  status: POSPaymentStatus;

  @Column({ type: 'decimal', precision: 14, scale: 2 })
  amount: number;

  @Column({ type: 'char', length: 3 })
  currency: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  payment_reference: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  processed_at: Date | null;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;
}