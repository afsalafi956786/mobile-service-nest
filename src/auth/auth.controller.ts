import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { LoginAuthDto } from './dto/login-auth.dto';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('create-admin')
  @ApiOperation({ summary: 'Create Admin' })
  @ApiBody({ type: CreateAuthDto })
  async create(
    @Body() createAuthDto: CreateAuthDto,
  ): Promise<{ success: boolean; message: string; statusCode: number }> {
    return this.authService.createAdmin(createAuthDto);
  }

  @Post('login')
  async login(@Body() loginAuthDto: LoginAuthDto): Promise<{
    success: boolean;
    token: string;
    message: string;
    statusCode: number;
  }> {
    return this.authService.userLogin(loginAuthDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.authService.remove(+id);
  }
}
