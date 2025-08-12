import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
  console.log('Servidor iniciado en http://localhost:3000');
}
bootstrap().catch((err) => {
  console.error('Error al iniciar la app', err);
});
