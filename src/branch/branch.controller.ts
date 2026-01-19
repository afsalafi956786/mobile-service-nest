import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { BranchService } from './branch.service';
import { AuthGuard } from 'src/auth/auth.guard';
import { ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateBranchDto } from './dto/create-branch.dto';
import type { AuthRequest } from 'src/user/user.types';
import { successFetchReponseDto, SuccessResponseDto } from 'src/common/services/common.types';
import { UpdateBranchDto } from './dto/update-branch.dto';

@ApiTags('Branch')
@Controller('branch')
export class BranchController {
  constructor(private readonly branchService: BranchService) {}

  @UseGuards(AuthGuard)
  @Post()
  @ApiOperation({ summary: 'Create Branch' })
  @ApiBody({ type: CreateBranchDto })
  async create(
    @Req() req: AuthRequest,
    @Body() createBranchDto: CreateBranchDto,
  ): Promise<SuccessResponseDto> {
    const userId = req.user.userId;
    return this.branchService.createBranch(createBranchDto, userId);
  }

  @UseGuards(AuthGuard)
  @Put(':branchId')
  @ApiOperation({ summary: 'Update Branch' })
  @ApiBody({ type: UpdateBranchDto })
  async update(
    @Param('branchId') branchId: string,
    @Req() req: AuthRequest,
    @Body() udpateBranchDto: UpdateBranchDto,
  ): Promise<SuccessResponseDto> {
    const userId = req.user.userId;
    return this.branchService.updateBranch(branchId, udpateBranchDto, userId);
  }

  @UseGuards(AuthGuard)
  @Get()
  @ApiOperation({ summary: 'Get All Branches' })
  async getAll(
    @Req() req: AuthRequest,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ): Promise<successFetchReponseDto> {
    const userId = req.user.userId;
    return this.branchService.getAllBranches(userId,Number(page),Number(limit));
  }


  @UseGuards(AuthGuard)
  @Get(':branchId')
  @ApiOperation({ summary: 'Delete Branch' })
  async delete(
    @Req() req: AuthRequest,
    @Param('branchId') branchId: string,
  ): Promise<SuccessResponseDto> {
    const userId = req.user.userId;
    return this.branchService.deleteBranch(userId,branchId);
  }


}
