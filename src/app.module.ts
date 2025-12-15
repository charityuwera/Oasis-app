import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { getDatabaseConfig } from './config/database.config';

// This is the MAIN module - the central control room!
@Module({
  imports: [
    // 1. Load environment variables (.env file)
    ConfigModule.forRoot({
      isGlobal: true, // Make config available everywhere
      envFilePath: '.env', // Where to find the .env file
    }),

    // 2. Connect to database
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: getDatabaseConfig,
    }),

    // 3. Load feature modules
    AuthModule,
    UsersModule,
  ],
})
export class AppModule {}
