import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { VendorsService } from './vendors.service';
import { CreateVendorDto } from './dto/create-vendor.dto';
import { UpdateVendorDto } from './dto/update-vendor.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '../../common/constants/roles.enum';
import { ParseObjectIdPipe } from '../../common/pipes/parse-objectid.pipe';

@Controller('vendors')
@UseGuards(JwtAuthGuard, RolesGuard)
export class VendorsController {
  constructor(private readonly vendors: VendorsService) {}

  @Roles(Role.Admin)
  @Post()
  create(@Body() dto: CreateVendorDto) { return this.vendors.create(dto); }

  @Roles(Role.Admin, Role.User, Role.Vendor)
  @Get()
  findAll() { return this.vendors.findAll(); }

  @Roles(Role.Admin, Role.Vendor)
  @Get(':id')
  findOne(@Param('id', ParseObjectIdPipe) id: string) { return this.vendors.findOne(id); }

  @Roles(Role.Admin, Role.Vendor)
  @Patch(':id')
  update(@Param('id', ParseObjectIdPipe) id: string, @Body() dto: UpdateVendorDto) {
    return this.vendors.update(id, dto);
  }

  @Roles(Role.Admin)
  @Delete(':id')
  remove(@Param('id', ParseObjectIdPipe) id: string) { return this.vendors.remove(id); }
}
