import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import { CreateAuthDto } from 'src/auth/dto/create-auth.dto';
import { Role } from './user.types';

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

  findAll() {
    return `This action returns all user`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
