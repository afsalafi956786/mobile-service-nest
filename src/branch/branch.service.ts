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
import { Role } from 'src/user/user.types';
import { UserHelper } from 'src/common/services/user-helper';
import {
  successFetchReponseDto,
  SuccessResponseDto,
} from 'src/common/services/common.types';
import { UpdateBranchDto } from './dto/update-branch.dto';

@Injectable()
export class BranchService {
  constructor(
    private readonly userHelperService: UserHelper,
    @InjectModel(Branch.name)
    private readonly branchModel: Model<BranchDocument>,
  ) {}

  async createBranch(
    dto: CreateBranchDto,
    userId: string,
  ): Promise<SuccessResponseDto> {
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
      statusCode: HttpStatus.CREATED,
    };
  }

  async updateBranch(
    branchId: string,
    dto: UpdateBranchDto,
    userId: string,
  ): Promise<SuccessResponseDto> {
    const user = await this.userHelperService.getUserOrThrow(userId);

    if (user.role !== Role.Admin) {
      throw new ForbiddenException('Only admin can create branch');
    }

    const branch = await this.branchModel.findById(branchId);

    if (!branch) {
      throw new BadRequestException('Branch not found');
    }

    if (dto.name && dto.name !== branch.name) {
      const exists = await this.branchModel.exists({ name: dto.name });
      if (exists) {
        throw new BadRequestException('Branch name already exists');
      }
    }

    await this.branchModel.updateOne({ _id: branchId }, { $set: dto });

    return {
      success: true,
      message: 'Branch updated successfully',
      statusCode: HttpStatus.CREATED,
    };
  }

  async getAllBranches(
    userId: string,
    page = 1,
    limit = 10,
  ): Promise<successFetchReponseDto> {
    const user = await this.userHelperService.getUserOrThrow(userId);

    const skip = (page - 1) * limit;

    let branches: BranchDocument[] = [];
    let totalCount = 0;

    if (user.role === Role.Admin) {
      // Admin → multiple branches
      [branches, totalCount] = await Promise.all([
        this.branchModel
          .find({ adminId: user._id })
          .skip(skip)
          .limit(limit)
          .sort({ createdAt: -1 }),
        this.branchModel.countDocuments({ adminId: user._id }),
      ]);
    } else if (user.role === Role.user) {
      const branch = await this.branchModel.findById(user.branchId);
      branches = branch ? [branch] : [];
      totalCount = branches.length;
    } else {
      throw new ForbiddenException('Invalid role');
    }

    const totalPages = Math.ceil(totalCount / limit);

    return {
      success: true,
      statusCode: HttpStatus.OK,
      data: branches,
      pagination: {
        totalItems: totalCount,
        totalPages,
        currentPage: page,
        limit,
      },
    };
  }

  async deleteBranch(
    userId: string,
    branchId: string,
  ): Promise<SuccessResponseDto> {
    const user = await this.userHelperService.getUserOrThrow(userId);
    if (user.role !== Role.Admin) {
      throw new ForbiddenException('Only admin can delete branch');
    }
    await this.branchModel.findByIdAndDelete(branchId);
    return {
      success: true,
      message: 'Branch deleted successfully',
      statusCode: HttpStatus.OK,
    };
  }
}
