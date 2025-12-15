import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';

// @Module is like a BOX that groups related things together
@Module({
  // imports = What other modules/features do we need?
  imports: [
    TypeOrmModule.forFeature([User]), // Give us access to User table
  ],
  // exports = What do we share with other modules?
  exports: [TypeOrmModule], // Other modules can use our User repository
})
export class UsersModule {}