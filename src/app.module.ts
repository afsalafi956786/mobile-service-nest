import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { BranchModule } from './branch/branch.module';

@Module({
  imports: [
  ConfigModule.forRoot(),
   MongooseModule.forRoot(process.env.MONGODB_URL as string),
   AuthModule,
   UserModule,
   BranchModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
