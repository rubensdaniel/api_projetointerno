import { NestFactory } from '@nestjs/core';
import { ProdutoModule } from './produto/produto.module';

async function bootstrap() {
  const app = await NestFactory.create(ProdutoModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
