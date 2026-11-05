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
import { POSTerminalEntity } from '../terminal_pos/terminal_pos.entity';
import { POSSaleEntity } from '../sales/sales.entity';

export enum POSCashRegisterStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

export enum POSCashRegisterSessionStatus {
  OPEN = 'open',
  CLOSED = 'closed',
}

@Entity('pos_cash_registers')
@Index(['business_id', 'register_code'], { unique: true })
@Index(['business_id', 'status'])
export class POSCashRegisterEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  business_id: string;

  @ManyToOne(() => BusinessEntity, (business) => business.posCashRegisters, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'business_id' })
  business: BusinessEntity;

  @Column({ type: 'varchar', length: 50 })
  register_code: string;

  @Column({ type: 'varchar', length: 100 })
  register_name: string;

  @Column({
    type: 'enum',
    enum: POSCashRegisterStatus,
    default: POSCashRegisterStatus.ACTIVE,
  })
  status: POSCashRegisterStatus;

  @OneToMany(() => POSCashRegisterSessionEntity, (session) => session.register)
  sessions: POSCashRegisterSessionEntity[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}

@Entity('pos_cash_register_sessions')
@Index(['register_id', 'opened_at'])
@Index(['terminal_id', 'status'])
@Check('CHK_POS_REGISTER_SESSION_OPENING_BALANCE_NON_NEGATIVE', '"opening_balance" >= 0')
@Check('CHK_POS_REGISTER_SESSION_CLOSING_BALANCE_NON_NEGATIVE', '"closing_balance" IS NULL OR "closing_balance" >= 0')
@Check(
  'CHK_POS_REGISTER_SESSION_CLOSING_STATE',
  `("status" = 'open' AND "closed_at" IS NULL AND "closed_by_id" IS NULL AND "closing_balance" IS NULL) OR ("status" = 'closed' AND "closed_at" IS NOT NULL AND "closed_by_id" IS NOT NULL AND "closing_balance" IS NOT NULL)`,
)
export class POSCashRegisterSessionEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  register_id: string;

  @ManyToOne(() => POSCashRegisterEntity, (register) => register.sessions, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'register_id' })
  register: POSCashRegisterEntity;

  @Column({ type: 'uuid' })
  terminal_id: string;

  @ManyToOne(
    () => POSTerminalEntity,
    (terminal) => terminal.registerSessions,
    {
      nullable: false,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'terminal_id' })
  terminal: POSTerminalEntity;

  @Column({ type: 'uuid' })
  opened_by_id: string;

  @ManyToOne(() => UserEntity, (user) => user.openedPosRegisterSessions, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'opened_by_id' })
  openedBy: UserEntity;

  @Column({ type: 'uuid', nullable: true })
  closed_by_id: string | null;

  @ManyToOne(() => UserEntity, (user) => user.closedPosRegisterSessions, {
    nullable: true,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'closed_by_id' })
  closedBy: UserEntity | null;

  @Column({
    type: 'enum',
    enum: POSCashRegisterSessionStatus,
    default: POSCashRegisterSessionStatus.OPEN,
  })
  status: POSCashRegisterSessionStatus;

  @Column({ type: 'decimal', precision: 14, scale: 2 })
  opening_balance: number;

  @Column({ type: 'decimal', precision: 14, scale: 2, nullable: true })
  closing_balance: number | null;

  @Column({ type: 'timestamptz' })
  opened_at: Date;

  @Column({ type: 'timestamptz', nullable: true })
  closed_at: Date | null;

  @OneToMany(() => POSSaleEntity, (sale) => sale.registerSession)
  sales: POSSaleEntity[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}