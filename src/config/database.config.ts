import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';

// This function tells TypeORM how to connect to PostgreSQL
export const getDatabaseConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => {
  return {
    type: 'postgres', // We're using PostgreSQL
    host: configService.get('DATABASE_HOST'), // Where is the database?
    port: configService.get('DATABASE_PORT'), // Which port?
    username: configService.get('DATABASE_USER'), // Username to log in
    password: configService.get('DATABASE_PASSWORD'), // Password
    database: configService.get('DATABASE_NAME'), // Database name
    entities: [__dirname + '/../**/*.entity{.ts,.js}'], // Where are our data models?
    synchronize: true, // Auto-create tables (ONLY use in development!)
    logging: true, // Show database queries in console (helps with debugging)
  };
};