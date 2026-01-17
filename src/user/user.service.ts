import {
  BadRequestException,
  ConflictException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import { CreateAuthDto } from 'src/auth/dto/create-auth.dto';
import { Role } from './user.types';
import * as bcrypt from 'bcrypt';
import { LoginAuthDto } from 'src/auth/dto/login-auth.dto';

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private USER_MODEL: Model<User>) {}
  async createAdmin(createUserDto: CreateAuthDto) {
    const existAdmin = await this.USER_MODEL.findOne({
      email: createUserDto.email,
    });

    if (existAdmin) {
      throw new ConflictException('User already exists');
    }

    return await this.USER_MODEL.create({
      name: createUserDto.name,
      email: createUserDto.email,
      password: createUserDto.password,
      role: Role.Admin,
    });
  }

  async userLogin(loginAuthDto: LoginAuthDto) {
    const existUser = await this.USER_MODEL.findOne({
      email: loginAuthDto.email,
    });

    if (!existUser) {
      throw new NotFoundException('User not found');
    }

    const compare = await bcrypt.compare(
      loginAuthDto.password,
      existUser.password,
    );

    if (!compare) {
      throw new ConflictException('Invalid user credentials');
    }

    return existUser;
  }

  async findOne(id: string): Promise<{
    success: boolean;
    user: Partial<User>;
    statusCode: number;
  }> {
    const user = await this.USER_MODEL.findById(id).select('-password').lean();
    if (!user) {
      throw new NotFoundException('User not found!');
    }
    return {
      success: true,
      user,
      statusCode: HttpStatus.OK,
    };
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
