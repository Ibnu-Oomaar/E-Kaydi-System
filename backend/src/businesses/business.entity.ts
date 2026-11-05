
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  RelationId,
  UpdateDateColumn,
} from 'typeorm';
import { UserEntity } from '../users/user.entity';
import { POSTerminalEntity } from '../pos/terminal_pos/terminal_pos.entity';
import { POSSaleEntity } from '../pos/sales/sales.entity';
import { POSCustomerEntity } from '../pos/customers/customer.entity';
import { POSReturnEntity } from '../pos/Returns & Refunds/Returns & Refunds.entity';
import { POSDiscountEntity } from '../pos/Discounts/discounts.entity';
import { POSCashRegisterEntity } from '../pos/cash_registers/cash_registers.entity';
import { POSReceiptEntity } from '../pos/Receipts & Invoices/Receipts & Invoices.entity';
import { POSReportEntity } from '../pos/reports/reports.entity';

export enum BusinessType {
  SUPERMARKET = 'SUPERMARKET',
  STORE = 'STORE',
  WHOLESALER = 'WHOLESALER',
  PHARMACY = 'PHARMACY',
}

export enum BusinessLicenseStatus {
  NOT_SUBMITTED = 'NOT_SUBMITTED',
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  EXPIRED = 'EXPIRED',
}

@Entity('businesses')
export class BusinessEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 150 })
  business_name: string;

  @Column({
    type: 'enum',
    enum: BusinessType,
    enumName: 'businesses_business_type_enum',
  })
  business_type: BusinessType;

  @Column({ type: 'varchar', length: 255, nullable: true })
  business_email: string ;

  @Column({ type: 'varchar', length: 30, nullable: true })
  business_phone: string ;

  @Column({ type: 'text', nullable: true })
  business_address: string ;

  // Business License Information

  @Column({ type: 'varchar', length: 100, nullable: true })
  license_number: string | null;

  @Column({ type: 'varchar', length: 500, nullable: true })
  license_document: string | null;

  @Column({ type: 'date', nullable: true })
  license_issued_at: Date | null;

  @Column({ type: 'date', nullable: true })
  license_expires_at: Date | null;

  @Column({
    type: 'enum',
    enum: BusinessLicenseStatus,
    enumName: 'businesses_license_status_enum',
    default: BusinessLicenseStatus.NOT_SUBMITTED,
  })
  license_status: BusinessLicenseStatus;

  // Business Owner Relationship

  @ManyToOne(() => UserEntity, (user) => user.businesses, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'owner_id' })
  owner: UserEntity;

  @RelationId((business: BusinessEntity) => business.owner)
  owner_id: string;

  @OneToMany(() => POSTerminalEntity, (terminal) => terminal.business)
  posTerminals: POSTerminalEntity[];

  @OneToMany(() => POSSaleEntity, (sale) => sale.business)
  posSales: POSSaleEntity[];

  @OneToMany(() => POSCustomerEntity, (customer) => customer.business)
  posCustomers: POSCustomerEntity[];

  @OneToMany(() => POSReturnEntity, (posReturn) => posReturn.business)
  posReturns: POSReturnEntity[];

  @OneToMany(() => POSDiscountEntity, (discount) => discount.business)
  posDiscounts: POSDiscountEntity[];

  @OneToMany(() => POSCashRegisterEntity, (register) => register.business)
  posCashRegisters: POSCashRegisterEntity[];

  @OneToMany(() => POSReceiptEntity, (document) => document.business)
  posDocuments: POSReceiptEntity[];

  @OneToMany(() => POSReportEntity, (report) => report.business)
  posReports: POSReportEntity[];

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  @Column({ type: 'boolean', default: false })
  is_verified: boolean;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}
