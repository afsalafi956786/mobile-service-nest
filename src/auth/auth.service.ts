import { HttpStatus, Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import bcrypt from 'bcrypt';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}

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

  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }


  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
