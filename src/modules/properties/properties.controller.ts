import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { CreatePropertyDto } from './dto/create-property.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '../../common/constants/roles.enum';
import { ParseObjectIdPipe } from '../../common/pipes/parse-objectid.pipe';

@Controller('properties')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PropertiesController {
  constructor(private readonly properties: PropertiesService) {}

  @Roles(Role.Admin, Role.Vendor)
  @Post()
  create(@Body() dto: CreatePropertyDto) { return this.properties.create(dto); }

  @Roles(Role.Admin, Role.User, Role.Vendor)
  @Get()
  findAll() { return this.properties.findAll(); }

  @Roles(Role.Admin, Role.User, Role.Vendor)
  @Get(':id')
  findOne(@Param('id', ParseObjectIdPipe) id: string) { return this.properties.findOne(id); }

  @Roles(Role.Admin, Role.Vendor)
  @Patch(':id')
  update(@Param('id', ParseObjectIdPipe) id: string, @Body() dto: Partial<CreatePropertyDto>) {
    return this.properties.update(id, dto);
  }

  @Roles(Role.Admin)
  @Delete(':id')
  remove(@Param('id', ParseObjectIdPipe) id: string) { return this.properties.remove(id); }
}
