// import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';
// import { JogoModule } from './jogos/jogo.module';
// import { CategoriaModule } from './categoria/categoria.module';

// @Module({
//   imports: [
//     JogoModule,
//     CategoriaModule
//   ],
//   controllers: [AppController],
//   providers: [AppService],
// })
// export class AppModule {}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoriaModule } from './categoria/categoria.module';
import { Categoria } from './categoria/entities/categoria.entity';
import { Jogo } from './jogos/entities/jogo.entity';
import { JogoModule } from './jogos/jogo.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'F8!terra@6voo',
      database: 'db_lojagames',
      entities: [Jogo, Categoria],
      synchronize: true,
      logging: true,
    }),
    JogoModule,
    CategoriaModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
