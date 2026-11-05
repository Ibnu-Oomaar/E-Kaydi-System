import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { BusinessEntity } from '../../businesses/business.entity';
import { UserEntity } from '../../users/user.entity';

export enum POSReportType {
  SALES = 'sales',
  PAYMENTS = 'payments',
  RETURNS = 'returns',
  DISCOUNTS = 'discounts',
  CASH_REGISTER = 'cash_register',
  PRODUCT_PERFORMANCE = 'product_performance',
}

export enum POSReportPeriod {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
  YEARLY = 'yearly',
  CUSTOM = 'custom',
}

@Entity('pos_reports')
@Index(['business_id', 'report_type', 'generated_at'])
@Index(['generated_by_id'])
export class POSReportEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  business_id: string;

  @ManyToOne(() => BusinessEntity, (business) => business.posReports, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'business_id' })
  business: BusinessEntity;

  @Column({ type: 'varchar', length: 150 })
  report_name: string;

  @Column({
    type: 'enum',
    enum: POSReportType,
  })
  report_type: POSReportType;

  @Column({
    type: 'enum',
    enum: POSReportPeriod,
  })
  period: POSReportPeriod;

  @Column({ type: 'date' })
  start_date: Date;

  @Column({ type: 'date' })
  end_date: Date;

  @Column({ type: 'uuid' })
  generated_by_id: string;

  @ManyToOne(() => UserEntity, (user) => user.posReports, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'generated_by_id' })
  generatedBy: UserEntity;

  @Column({ type: 'jsonb', default: () => "'{}'::jsonb" })
  filters: Record<string, unknown>;

  @Column({ type: 'jsonb', default: () => "'{}'::jsonb" })
  report_data: Record<string, unknown>;

  @CreateDateColumn({ type: 'timestamptz' })
  generated_at: Date;
}