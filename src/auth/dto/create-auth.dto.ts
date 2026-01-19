import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAuthDto {

@ApiProperty({ example:'Afsal'})
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example:'Afsal@gmail.com'})
  @IsString()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example:'123456'})
  @IsString()
  @IsNotEmpty()
  password: string;

  @ApiProperty({ example:'admin'})
  @IsString()
  @IsNotEmpty()
  role: string;
}
