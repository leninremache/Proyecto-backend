// importo NestFactory para crear la aplicacion
import { NestFactory } from '@nestjs/core'

// importo el modulo principal de la app
import { AppModule } from './app.module'

// esta funcion arranca el servidor
async function bootstrap() {
  // creo la aplicacion con el modulo principal
  const app = await NestFactory.create(AppModule)

  // habilito CORS para que React en el puerto 5173 pueda hablar con este servidor
  // sin esto el navegador bloquea las peticiones por seguridad
  app.enableCors()

  // el servidor escucha en el puerto 3001
  await app.listen(3001)

  console.log('Servidor NestJS corriendo en http://localhost:3001')
}

// llamo a la funcion para arrancar todo
bootstrap()
