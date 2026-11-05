import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';

// Warehouse Locations & Zones
import { WarehouseLocationEntity } from '../../warehouse/warehouseLocation/location.entity';
import { WarehouseZoneEntity } from '../../warehouse/warehouseZone/zone.entity';

// Warehouse Transfers
import { WarehouseTransferEntity } from '../../warehouse/warehouseTransfers/transfer.entity';

// Transfer Requests
import { TransferRequestEntity } from '../../warehouse/TransferRequests/transfer_request.entity';

// Receiving
import { ReceivingEntity } from '../../warehouse/receivingManagement/receiving.entity';

// Dispatch
import { DispatchEntity } from '../../warehouse/dispatchManagement/dispatch.entity';

// Warehouse Operations
import { WarehouseOperationEntity } from '../../warehouse/warehouseOperations/operation.entity';

// Warehouse Staff
import { WarehouseStaffEntity } from '../../warehouse/warehouseStaffManagement/staff.entity';

// Warehouse Reports
import { WarehouseReportEntity } from '../../warehouse/warehouseReports/report.entity';

// Inventory records
import { StockEntity } from '../../inventory/Stock managment/stock.entity';
import { StockMovementEntity } from '../../inventory/stock_movements magament/stock_movement.entity';
import { StockAdjustmentEntity } from '../../inventory/stock_adjustments magament/stock_adjustments.entity';
import { BatchExpiryDateEntity } from '../../inventory/batch_expiry_date management/batch_expiry_date.entity';
import { PurchasingEntity } from '../../inventory/purchasing managment/purchasing.entity';
import { InventoryReportEntity } from '../../inventory/inventory report/inventory_report.entity';
import { POSSaleEntity } from '../../pos/sales/sales.entity';

export enum WarehouseType {
  MAIN = 'main',
  BRANCH = 'branch',
}

export enum WarehouseStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

@Entity('warehouses')
@Index(['manager_id'])
@Index(['status'])
export class WarehouseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 150 })
  name: string;

  @Column({ type: 'varchar', length: 50, unique: true })
  code: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({
    type: 'enum',
    enum: WarehouseType,
    default: WarehouseType.BRANCH,
  })
  warehouse_type: WarehouseType;

  @Column({ type: 'text', nullable: true })
  address: string | null;

  @Column({ type: 'varchar', length: 30, nullable: true })
  phone: string | null;

  @Column({ type: 'uuid', nullable: true })
  manager_id: string | null;

  @Column({ type: 'boolean', default: false })
  is_main: boolean;

  @Column({
    type: 'enum',
    enum: WarehouseStatus,
    default: WarehouseStatus.ACTIVE,
  })
  status: WarehouseStatus;

  // 1. Warehouse → Warehouse Locations
  @OneToMany(
    () => WarehouseLocationEntity,
    (location) => location.warehouse,
  )
  locations: WarehouseLocationEntity[];

  // 2. Warehouse → Warehouse Zones
  @OneToMany(
    () => WarehouseZoneEntity,
    (zone) => zone.warehouse,
  )
  zones: WarehouseZoneEntity[];

  // 3. Warehouse → Outgoing Transfers
  @OneToMany(
    () => WarehouseTransferEntity,
    (transfer) => transfer.sourceWarehouse,
  )
  outgoingTransfers: WarehouseTransferEntity[];

  // 4. Warehouse → Incoming Transfers
  @OneToMany(
    () => WarehouseTransferEntity,
    (transfer) => transfer.destinationWarehouse,
  )
  incomingTransfers: WarehouseTransferEntity[];

  // 5. Warehouse → Outgoing Transfer Requests
  @OneToMany(
    () => TransferRequestEntity,
    (request) => request.sourceWarehouse,
  )
  outgoingTransferRequests: TransferRequestEntity[];

  // 6. Warehouse → Incoming Transfer Requests
  @OneToMany(
    () => TransferRequestEntity,
    (request) => request.destinationWarehouse,
  )
  incomingTransferRequests: TransferRequestEntity[];

  // 7. Warehouse → Receivings
  @OneToMany(
    () => ReceivingEntity,
    (receiving) => receiving.warehouse,
  )
  receivings: ReceivingEntity[];

  // 8. Warehouse → Dispatches
  @OneToMany(
    () => DispatchEntity,
    (dispatch) => dispatch.warehouse,
  )
  dispatches: DispatchEntity[];

  // 9. Warehouse → Operations
  @OneToMany(
    () => WarehouseOperationEntity,
    (operation) => operation.warehouse,
  )
  operations: WarehouseOperationEntity[];

  // 10. Warehouse → Staff
  @OneToMany(
    () => WarehouseStaffEntity,
    (staff) => staff.warehouse,
  )
  staff: WarehouseStaffEntity[];

  // 11. Warehouse → Reports
  @OneToMany(
    () => WarehouseReportEntity,
    (report) => report.warehouse,
  )
  reports: WarehouseReportEntity[];

  @OneToMany(() => StockEntity, (stock) => stock.warehouse)
  stocks: StockEntity[];

  @OneToMany(() => StockMovementEntity, (movement) => movement.warehouse)
  stockMovements: StockMovementEntity[];

  @OneToMany(() => StockAdjustmentEntity, (adjustment) => adjustment.warehouse)
  stockAdjustments: StockAdjustmentEntity[];

  @OneToMany(() => BatchExpiryDateEntity, (batch) => batch.warehouse)
  batchExpiries: BatchExpiryDateEntity[];

  @OneToMany(() => PurchasingEntity, (purchasing) => purchasing.warehouse)
  purchasings: PurchasingEntity[];

  @OneToMany(() => InventoryReportEntity, (report) => report.warehouse)
  inventoryReports: InventoryReportEntity[];

  @OneToMany(() => POSSaleEntity, (sale) => sale.warehouse)
  posSales: POSSaleEntity[];

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;
}