import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {

  // Atribuindo ao app acesso aos métodos do Express no Nest
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Configura o acesso estático: o metodo aponta para raiz do projjeto
  app.useStaticAssets(join(process.cwd(), 'public'), {
    prefix: '/static/', // definido prefixo da URL
  });

  // Ativa a validação global
  app.useGlobalPipes(
      new ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
    }),
  );
  
  // Essencial para o Angular (Porta 3000) conseguir falar com o Nest (Porta 3001)
  app.enableCors()

  const port = process.env.PORT || 3001;
  await app.listen(port);
  console.log(`Application is running on: http://localhost:${port}`);
}
bootstrap();
 