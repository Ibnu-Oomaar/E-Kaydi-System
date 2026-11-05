import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  JoinColumn,
} from 'typeorm';
import { BusinessEntity } from '../../businesses/business.entity';
import { POSSaleEntity } from '../sales/sales.entity';
import { POSCashRegisterSessionEntity } from '../cash_registers/cash_registers.entity';

export enum POSTerminalStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  MAINTENANCE = 'maintenance',
}

@Entity('pos_terminals')
@Index(['business_id', 'terminal_code'], { unique: true })
@Index(['business_id', 'status'])
export class POSTerminalEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  business_id: string;

  @ManyToOne(() => BusinessEntity, (business) => business.posTerminals, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'business_id' })
  business: BusinessEntity;

  @Column({ type: 'varchar', length: 50 })
  terminal_code: string;

  @Column({ type: 'varchar', length: 100 })
  terminal_name: string;

  @Column({
    type: 'enum',
    enum: POSTerminalStatus,
    default: POSTerminalStatus.ACTIVE,
  })
  status: POSTerminalStatus;

  @OneToMany(() => POSSaleEntity, (sale) => sale.terminal)
  sales: POSSaleEntity[];

  @OneToMany(
    () => POSCashRegisterSessionEntity,
    (session) => session.terminal,
  )
  registerSessions: POSCashRegisterSessionEntity[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}