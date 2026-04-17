import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MarcasModule } from './modules/marcas/marcas.module';
import { LojasModule } from './modules/lojas/lojas.module';
import { MarcasLojasModule } from './modules/marcas-lojas/marcas-lojas.module';
import { ProdutosModule } from './modules/produtos/produtos.module';
import { ProdutosImgModule } from './modules/produtos-img/produtos-img.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';


@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'public'), // Aponta para /app/public
      serveRoot: '/public', // A URL deve começar com /public
    }),
    MarcasModule,
    LojasModule,
    MarcasLojasModule,
    ProdutosModule,
    ProdutosImgModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule{
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply((req, res, next) => {
        console.log(`Requisicao: ${new Date().toISOString()} [  ${req.originalUrl}  ]`);
        next();
      })
      .forRoutes('*');
  }
}
