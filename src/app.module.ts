import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
   MongooseModule.forRoot(process.env.MONGODB_URL as string),
   AuthModule,
   UserModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
