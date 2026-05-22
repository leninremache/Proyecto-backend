import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  // habilito CORS para que React pueda conectarse
  app.enableCors()

  await app.listen(3001)
  console.log('Servidor NestJS corriendo en http://localhost:3001')
}

bootstrap()
