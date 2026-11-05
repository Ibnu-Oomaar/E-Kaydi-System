import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { BusinessEntity } from '../../businesses/business.entity';
import { POSSaleEntity } from '../sales/sales.entity';

export enum POSDocumentType {
  RECEIPT = 'receipt',
  INVOICE = 'invoice',
}

export enum POSDocumentStatus {
  ISSUED = 'issued',
  VOIDED = 'voided',
}

@Entity('pos_documents')
@Index(['business_id', 'document_number'], { unique: true })
@Index(['business_id', 'issued_at'])
export class POSReceiptEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  business_id: string;

  @ManyToOne(() => BusinessEntity, (business) => business.posDocuments, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'business_id' })
  business: BusinessEntity;

  @Column({ type: 'uuid', unique: true })
  sale_id: string;

  @OneToOne(() => POSSaleEntity, (sale) => sale.receipt, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'sale_id' })
  sale: POSSaleEntity;

  @Column({ type: 'varchar', length: 100 })
  document_number: string;

  @Column({
    type: 'enum',
    enum: POSDocumentType,
  })
  document_type: POSDocumentType;

  @Column({
    type: 'enum',
    enum: POSDocumentStatus,
    default: POSDocumentStatus.ISSUED,
  })
  status: POSDocumentStatus;

  @Column({ type: 'timestamptz' })
  issued_at: Date;

  @Column({ type: 'jsonb' })
  document_data: Record<string, unknown>;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;
}