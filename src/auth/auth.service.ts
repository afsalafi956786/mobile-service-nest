import { HttpStatus, Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import * as bcrypt from 'bcrypt';
import { UserService } from 'src/user/user.service';
import { JwtService } from '@nestjs/jwt';
import { LoginAuthDto } from './dto/login-auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async createAdmin(createAuthDto: CreateAuthDto): Promise<{
    success: boolean;
    message: string;
    statusCode: number;
  }> {
    const salt = 10;
    const hash = await bcrypt.hash(createAuthDto.password, salt);

    const user = await this.userService.createAdmin({
      ...createAuthDto,
      password: hash,
    });

    return {
      success: true,
      message: 'User created successfully',
      statusCode: HttpStatus.CREATED,
    };
  }

  async userLogin(loginAuthDto: LoginAuthDto): Promise<{
    token: string;
    success: boolean;
    message: string;
    statusCode: number;
  }> {
    const user = await this.userService.userLogin(loginAuthDto);
    const payload = { userId: user._id };
    const token = await this.jwtService.signAsync(payload);

    return {
      token: token,
      success: true,
      message: 'User logged in successfully',
      statusCode: HttpStatus.OK,
    };
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
