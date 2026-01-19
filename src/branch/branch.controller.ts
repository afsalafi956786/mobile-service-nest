import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { BranchService } from './branch.service';
import { AuthGuard } from 'src/auth/auth.guard';
import { ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateBranchDto } from './dto/create-branch.dto';
import type { AuthRequest } from 'src/user/user.types';

@ApiTags('Branch')
@Controller('branch')
export class BranchController {
  constructor(private readonly branchService: BranchService) {}

  @UseGuards(AuthGuard)
  @Post()
  @ApiOperation({ summary: 'Create Branch' })
  @ApiBody({ type: CreateBranchDto })
  async create(@Req() req: AuthRequest ,
    @Body() createBranchDto: CreateBranchDto,
  ): Promise<{ success: boolean; message: string; statusCode: number }> {
    const userId = req.user.userId;
    return this.branchService.createBranch(createBranchDto,userId);
  }
}
