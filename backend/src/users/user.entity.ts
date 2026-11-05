import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { BusinessEntity } from '../businesses/business.entity';
import { POSSaleEntity } from '../pos/sales/sales.entity';
import { POSReturnEntity } from '../pos/Returns & Refunds/Returns & Refunds.entity';
import { POSCashRegisterSessionEntity } from '../pos/cash_registers/cash_registers.entity';
import { POSReportEntity } from '../pos/reports/reports.entity';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  first_name: string;

  @Column({ type: 'varchar', length: 100 })
  last_name: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255 })
  password: string;

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  @Column({ type: 'boolean', default: false })
  is_verified: boolean;

  @OneToMany(() => BusinessEntity, (business) => business.owner)
  businesses: BusinessEntity[];

  @OneToMany(() => POSSaleEntity, (sale) => sale.cashier)
  posSales: POSSaleEntity[];

  @OneToMany(() => POSReturnEntity, (posReturn) => posReturn.requestedBy)
  posReturnsRequested: POSReturnEntity[];

  @OneToMany(() => POSReturnEntity, (posReturn) => posReturn.reviewedBy)
  posReturnsReviewed: POSReturnEntity[];

  @OneToMany(
    () => POSCashRegisterSessionEntity,
    (session) => session.openedBy,
  )
  openedPosRegisterSessions: POSCashRegisterSessionEntity[];

  @OneToMany(
    () => POSCashRegisterSessionEntity,
    (session) => session.closedBy,
  )
  closedPosRegisterSessions: POSCashRegisterSessionEntity[];

  @OneToMany(() => POSReportEntity, (report) => report.generatedBy)
  posReports: POSReportEntity[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;

  @BeforeInsert()
  @BeforeUpdate()
  normalizeEmail(): void {
    this.email = this.email.trim().toLowerCase();
  }
}
