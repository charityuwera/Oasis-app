import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

// This is where the app STARTS - the ignition key! 🔑
async function bootstrap() {
  // Create the NestJS application
  const app = await NestFactory.create(AppModule);

  // Enable CORS (Cross-Origin Resource Sharing)
  // This allows your React/React Native frontend to talk to the backend
  app.enableCors({
    origin: ['http://localhost:3000', 'http://localhost:19006'], // React Native Expo
    credentials: true, // Allow cookies
  });

  // Enable global validation
  // This makes ALL DTOs check for errors automatically!
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Remove properties that aren't in the DTO
      forbidNonWhitelisted: true, // Throw error if extra properties are sent
      transform: true, // Automatically transform payloads to DTO types
    }),
  );

  // Set global prefix for all routes
  app.setGlobalPrefix('api'); // Now all routes start with /api
  // Example: /api/auth/register, /api/auth/login

  // Get port from config
  const configService = app.get(ConfigService);
  const port = configService.get('PORT') || 3000;

  // Start the server! 🚀
  await app.listen(port);
  console.log(`🚀 Server is running on: http://localhost:${port}`);
  console.log(`📚 API docs: http://localhost:${port}/api`);
}

// Run the bootstrap function
bootstrap();
