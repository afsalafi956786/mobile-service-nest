import {
  BadRequestException,
  ForbiddenException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateBranchDto } from './dto/create-branch.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Branch, BranchDocument } from './Schemas/branch.schema';
import { User, UserDocument } from 'src/user/schemas/user.schema';
import { Role } from 'src/user/user.types';
import { UserHelper } from 'src/common/services/user-helper';
import { SuccessResponseDto } from 'src/common/services/common.types';

@Injectable()
export class BranchService {
  constructor(
    private readonly userHelperService: UserHelper,
    @InjectModel(Branch.name)
    private readonly branchModel: Model<BranchDocument>,
  ) {}

  async createBranch(dto: CreateBranchDto, userId: string): Promise<SuccessResponseDto> {
    const user = await this.userHelperService.getUserOrThrow(userId);

    if (user.role !== Role.Admin) {
      throw new ForbiddenException('Only admin can create branch');
    }

    const branchExists = await this.branchModel.exists({
      name: dto.name,
    });

    if (branchExists) {
      throw new BadRequestException('Branch already exists');
    }

    await this.branchModel.create({
      ...dto,
      adminId: user._id,
    });

    return {
      success: true,
      message: 'Branch created successfully',
      statusCode: 201,
    };
  }
}
