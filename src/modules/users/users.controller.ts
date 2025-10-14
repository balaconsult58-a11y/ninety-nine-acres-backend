import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '../../common/constants/roles.enum';
import { ParseObjectIdPipe } from '../../common/pipes/parse-objectid.pipe';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Roles(Role.Admin)
  @Post()
  create(@Body() dto: CreateUserDto) { return this.users.create(dto); }

  @Roles(Role.Admin)
  @Get()
  findAll() { return this.users.findAll(); }

  @Roles(Role.Admin)
  @Get(':id')
  findOne(@Param('id', ParseObjectIdPipe) id: string) { return this.users.findOne(id); }

  @Roles(Role.Admin)
  @Patch(':id')
  update(@Param('id', ParseObjectIdPipe) id: string, @Body() dto: UpdateUserDto) { return this.users.update(id, dto); }

  @Roles(Role.Admin)
  @Delete(':id')
  remove(@Param('id', ParseObjectIdPipe) id: string) { return this.users.remove(id); }
}
