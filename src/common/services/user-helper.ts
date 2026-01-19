
import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { User } from "src/user/schemas/user.schema";



@Injectable()
export class UserHelper {
    constructor( @InjectModel(User.name) private USER_MODEL: Model<User>) {}

     async getUserOrThrow(userId: Types.ObjectId | string) {
    const user = await this.USER_MODEL.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
}