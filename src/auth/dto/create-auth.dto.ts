import { IsNotEmpty, IsString, } from 'class-validator';

export class CreateAuthDto {

@IsString()
name:string;

@IsString()
email:string;

@IsString()
@IsNotEmpty()
password:string
    

@IsString()
role:string

}
