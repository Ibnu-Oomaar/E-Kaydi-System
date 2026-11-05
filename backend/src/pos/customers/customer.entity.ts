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

export enum POSCustomerStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

@Entity('pos_customers')
@Index(['business_id', 'email'])
@Index(['business_id', 'phone'])
@Index(['business_id', 'status'])
export class POSCustomerEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  business_id: string;

  @ManyToOne(() => BusinessEntity, (business) => business.posCustomers, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'business_id' })
  business: BusinessEntity;

  @Column({ type: 'varchar', length: 100 })
  first_name: string;

  @Column({ type: 'varchar', length: 100 })
  last_name: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email: string | null;

  @Column({ type: 'varchar', length: 30, nullable: true })
  phone: string | null;

  @Column({ type: 'text', nullable: true })
  address: string | null;

  @Column({
    type: 'enum',
    enum: POSCustomerStatus,
    default: POSCustomerStatus.ACTIVE,
  })
  status: POSCustomerStatus;

  @OneToMany(() => POSSaleEntity, (sale) => sale.customer)
  sales: POSSaleEntity[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}