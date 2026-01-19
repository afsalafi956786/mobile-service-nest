import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  BadRequestException,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './schemas/user.schema';
import { isValidObjectId } from 'mongoose';
import { AuthGuard } from 'src/auth/auth.guard';
import { MongoIdPipe } from 'src/common/pipes/mongo-id.pipe';


@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @UseGuards(AuthGuard)
  @Get(':id')
  async findOne(@Param('id', MongoIdPipe) id: string): Promise<{
    success: boolean;
    user: Partial<User>;
    statusCode: number;
  }> {
  return this.userService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }
}
