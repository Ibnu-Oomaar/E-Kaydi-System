
import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from '@app/users/user.entity';
import { BusinessEntity, BusinessType } from '@app/businesses/business.entity';
import { BusinessResponseInterface } from './types/businessResponse.interface';
import { BusinessResponseInputInterface } from './types/businessResponse.input.interface';


@Injectable()
export class BusinessesService {
  constructor(
    @InjectRepository(BusinessEntity)
    private readonly businessRepository: Repository<BusinessEntity>,
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async create(
    ownerId: string,
    businessResponseInputInterface:BusinessResponseInputInterface ,
  ): Promise<BusinessResponseInterface> {
    const owner = await this.userRepository.findOne({
      where: { id: ownerId, is_active: true },
    });

    if (!owner) {
      throw new UnauthorizedException('An active user account is required');
    }

    this.validateBusinessInput(businessResponseInputInterface);

    const business = this.businessRepository.create({
      business_name: businessResponseInputInterface.business_name.trim(),
      business_type: businessResponseInputInterface.business_type as BusinessType,
      business_email:
        businessResponseInputInterface.business_email?.trim().toLowerCase() ?? null,
      business_phone: businessResponseInputInterface.business_phone ?? null,
      business_address: businessResponseInputInterface.business_address ?? null,
      license_number: businessResponseInputInterface.license_number ?? null,
      license_document: businessResponseInputInterface.license_document ?? null,
      license_issued_at: businessResponseInputInterface.license_issued_at ?? null,
      license_expires_at: businessResponseInputInterface.license_expires_at ?? null,
      owner,
    });

    return this.toBusinessResponse(await this.businessRepository.save(business));
  }

  async findAll(ownerId: string): Promise<BusinessResponseInterface[]> {
    const businesses = await this.businessRepository.find({
      where: { owner: { id: ownerId }, is_active: true },
      order: { created_at: 'DESC' },
    });

    return businesses.map((business) => this.toBusinessResponse(business));
  }

  async findOne(id: string, ownerId: string): Promise<BusinessResponseInterface> {
    const business = await this.businessRepository.findOne({
      where: { id, owner: { id: ownerId }, is_active: true },
    });

    if (!business) {
      throw new NotFoundException('Business not found');
    }

    return this.toBusinessResponse(business);
  }

  async update(
    id: string,
    ownerId: string,
    businessInput: Partial<BusinessResponseInputInterface>,
  ): Promise<BusinessResponseInterface> {
    const business = await this.businessRepository.findOne({
      where: { id, owner: { id: ownerId }, is_active: true },
    });

    if (!business) {
      throw new NotFoundException('Business not found');
    }

    if (businessInput.business_name !== undefined) {
      if (!businessInput.business_name.trim()) {
        throw new BadRequestException('Business name cannot be empty');
      }
      business.business_name = businessInput.business_name.trim();
    }

    if (businessInput.business_type !== undefined) {
      if (!Object.values(BusinessType).some((type) => type === businessInput.business_type)) {
        throw new BadRequestException('Invalid business type');
      }
      business.business_type = businessInput.business_type as BusinessType;
    }

    if (businessInput.business_email !== undefined) {
      business.business_email =
        businessInput.business_email?.trim().toLowerCase() ?? null;
    }
    if (businessInput.business_phone !== undefined) {
      business.business_phone = businessInput.business_phone;
    }
    if (businessInput.business_address !== undefined) {
      business.business_address = businessInput.business_address;
    }
    if (businessInput.license_number !== undefined) {
      business.license_number = businessInput.license_number;
    }
    if (businessInput.license_document !== undefined) {
      business.license_document = businessInput.license_document;
    }
    if (businessInput.license_issued_at !== undefined) {
      business.license_issued_at = businessInput.license_issued_at;
    }
    if (businessInput.license_expires_at !== undefined) {
      business.license_expires_at = businessInput.license_expires_at;
    }

    return this.toBusinessResponse(await this.businessRepository.save(business));
  }

  async deactivate(id: string, ownerId: string): Promise<void> {
    const business = await this.businessRepository.findOne({
      where: { id, owner: { id: ownerId }, is_active: true },
    });

    if (!business) {
      throw new NotFoundException('Business not found');
    }

    business.is_active = false;
    await this.businessRepository.save(business);
  }

  private validateBusinessInput(businessInput: BusinessResponseInputInterface): void {
    if (
      !businessInput ||
      typeof businessInput.business_name !== 'string' ||
      !businessInput.business_name.trim()
    ) {
      throw new BadRequestException('Business name is required');
    }

    if (!Object.values(BusinessType).some((type) => type === businessInput.business_type)) {
      throw new BadRequestException('Invalid business type');
    }
  }

  private toBusinessResponse(business: BusinessEntity): BusinessResponseInterface {
    return {
      id: business.id,
      business_name: business.business_name,
      business_type: business.business_type,
      business_email: business.business_email,
      business_phone: business.business_phone,
      business_address: business.business_address,
      owner_id: business.owner_id,
      is_active: business.is_active,
      is_verified: business.is_verified,
      created_at: business.created_at,
      updated_at: business.updated_at,
    };
  }
}
