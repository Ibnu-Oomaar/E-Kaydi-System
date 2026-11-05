import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { BusinessEntity } from '../../businesses/business.entity';
import { UserEntity } from '../../users/user.entity';
import { WarehouseEntity } from '../../warehouse/warehouseManagement/warehouse.entity';
import { POSCustomerEntity } from '../customers/customer.entity';
import { POSTerminalEntity } from '../terminal_pos/terminal_pos.entity';
import { POSCashRegisterSessionEntity } from '../cash_registers/cash_registers.entity';
import { POSSaleItemEntity } from '../sales_items/sales_items.entity';
import { POSPaymentEntity } from '../payments/payments.entity';
import { POSReturnEntity } from '../Returns & Refunds/Returns & Refunds.entity';
import { POSDiscountEntity } from '../Discounts/discounts.entity';
import { POSReceiptEntity } from '../Receipts & Invoices/Receipts & Invoices.entity';

export enum POSSaleStatus {
  DRAFT = 'draft',
  COMPLETED = 'completed',
  VOIDED = 'voided',
  REFUNDED = 'refunded',
}

export enum POSSalePaymentStatus {
  UNPAID = 'unpaid',
  PARTIALLY_PAID = 'partially_paid',
  PAID = 'paid',
  REFUNDED = 'refunded',
}

@Entity('pos_sales')
@Index(['business_id', 'sale_number'], { unique: true })
@Index(['business_id', 'sold_at'])
@Index(['warehouse_id', 'sold_at'])
@Check('CHK_POS_SALE_TOTALS_NON_NEGATIVE', '"subtotal" >= 0 AND "tax_total" >= 0 AND "discount_total" >= 0 AND "total" >= 0 AND "amount_paid" >= 0 AND "change_due" >= 0')
export class POSSaleEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  business_id: string;

  @ManyToOne(() => BusinessEntity, (business) => business.posSales, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'business_id' })
  business: BusinessEntity;

  @Column({ type: 'varchar', length: 100 })
  sale_number: string;

  @Column({ type: 'uuid' })
  terminal_id: string;

  @ManyToOne(() => POSTerminalEntity, (terminal) => terminal.sales, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'terminal_id' })
  terminal: POSTerminalEntity;

  @Column({ type: 'uuid' })
  warehouse_id: string;

  @ManyToOne(() => WarehouseEntity, (warehouse) => warehouse.posSales, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'warehouse_id' })
  warehouse: WarehouseEntity;

  @Column({ type: 'uuid' })
  register_session_id: string;

  @ManyToOne(
    () => POSCashRegisterSessionEntity,
    (session) => session.sales,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'register_session_id' })
  registerSession: POSCashRegisterSessionEntity;

  @Column({ type: 'uuid' })
  cashier_id: string;

  @ManyToOne(() => UserEntity, (user) => user.posSales, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'cashier_id' })
  cashier: UserEntity;

  @Column({ type: 'uuid', nullable: true })
  customer_id: string | null;

  @ManyToOne(() => POSCustomerEntity, (customer) => customer.sales, {
    nullable: true,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'customer_id' })
  customer: POSCustomerEntity | null;

  @Column({
    type: 'enum',
    enum: POSSaleStatus,
    default: POSSaleStatus.DRAFT,
  })
  status: POSSaleStatus;

  @Column({
    type: 'enum',
    enum: POSSalePaymentStatus,
    default: POSSalePaymentStatus.UNPAID,
  })
  payment_status: POSSalePaymentStatus;

  @Column({ type: 'timestamptz' })
  sold_at: Date;

  @Column({ type: 'char', length: 3 })
  currency: string;

  @Column({ type: 'decimal', precision: 14, scale: 2, default: 0 })
  subtotal: number;

  @Column({ type: 'decimal', precision: 14, scale: 2, default: 0 })
  tax_total: number;

  @Column({ type: 'decimal', precision: 14, scale: 2, default: 0 })
  discount_total: number;

  @Column({ type: 'decimal', precision: 14, scale: 2, default: 0 })
  total: number;

  @Column({ type: 'decimal', precision: 14, scale: 2, default: 0 })
  amount_paid: number;

  @Column({ type: 'decimal', precision: 14, scale: 2, default: 0 })
  change_due: number;

  @Column({ type: 'text', nullable: true })
  notes: string | null;

  @OneToMany(() => POSSaleItemEntity, (item) => item.sale)
  items: POSSaleItemEntity[];

  @OneToMany(() => POSPaymentEntity, (payment) => payment.sale)
  payments: POSPaymentEntity[];

  @OneToMany(() => POSReturnEntity, (posReturn) => posReturn.sale)
  returns: POSReturnEntity[];

  @ManyToMany(() => POSDiscountEntity, (discount) => discount.sales)
  @JoinTable({
    name: 'pos_sale_discounts',
    joinColumn: { name: 'sale_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'discount_id', referencedColumnName: 'id' },
  })
  discounts: POSDiscountEntity[];

  @OneToOne(() => POSReceiptEntity, (receipt) => receipt.sale)
  receipt: POSReceiptEntity;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}