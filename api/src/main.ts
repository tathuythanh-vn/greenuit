import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter.js';
import { ResponseInterceptor } from './common/interceptors/response.interceptor.js';

/**
 * Bootstrap the NestJS application with global pipes, filters, interceptors, and Swagger.
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global route prefix — all endpoints start with /api
  app.setGlobalPrefix('api');
  app.enableCors();

  // Validate and whitelist incoming DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Unified error response format
  app.useGlobalFilters(new AllExceptionsFilter());

  // Wrap all successful responses in BaseResponse
  app.useGlobalInterceptors(new ResponseInterceptor());

  // Swagger API documentation at /docs
  const swaggerConfig = new DocumentBuilder()
    .setTitle('GreenUIT API')
    .setDescription('API quản lý chiến dịch môi trường xanh UIT')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  // Build and mount the Swagger document
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document);

  // Start listening
  const port = process.env.PORT ?? 4000;
  await app.listen(port);
  console.log(`API running on http://localhost:${port}`);
  console.log(`Swagger docs at http://localhost:${port}/docs`);
}

void bootstrap();
