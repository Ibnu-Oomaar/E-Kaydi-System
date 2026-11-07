import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { BusinessesService } from '@app/businesses/business.service';
import { BusinessResponseInputInterface } from './types/businessResponse.input.interface';
import { AuthenticatedRequest, JwtAuthGuard } from '@app/users/guards/jwt-auth.guard';

@Controller('businesses')
@UseGuards(JwtAuthGuard)
export class BusinessesController {
  constructor(private readonly businessesService: BusinessesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(
    @Req() req: AuthenticatedRequest,
    @Body() businessInput: BusinessResponseInputInterface,
  ) {
    return this.businessesService.create(
      this.getAuthenticatedUserId(req),
      businessInput,
    );
  }

  @Get()
  findAll(@Req() req: AuthenticatedRequest) {
    return this.businessesService.findAll(this.getAuthenticatedUserId(req));
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Req() req: AuthenticatedRequest) {
    return this.businessesService.findOne(
      id,
      this.getAuthenticatedUserId(req),
    );
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Req() req: AuthenticatedRequest,
    @Body() businessInput: Partial<BusinessResponseInputInterface>,
  ) {
    return this.businessesService.update(
      id,
      this.getAuthenticatedUserId(req),
      businessInput,
    );
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deactivate(@Param('id') id: string, @Req() req: AuthenticatedRequest) {
    return this.businessesService.deactivate(
      id,
      this.getAuthenticatedUserId(req),
    );
  }

  private getAuthenticatedUserId(req: AuthenticatedRequest): string {
    return req.user.id;
  }
}