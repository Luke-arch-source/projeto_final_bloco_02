import { Module } from '@nestjs/common';
import { Categoria } from './entities/categoria.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriaController } from './controllers/categoria.controller';
import { CategoriaService } from './services/categoria.service';



@Module({
    // imports: [
    //     TypeOrmModule.forRoot({
    //         type: 'mysql',
    //         host: 'localhost',
    //         port: 3306,
    //         username: 'root',
    //         password: 'F8!terra@6voo',
    //         database: 'db_lojagames',
    //         entities: [Categoria],
    //         synchronize: true,
    //         logging: true,
    //     }),
    //     CategoriaModule,
    // ],
    imports: [TypeOrmModule.forFeature([Categoria])],
    controllers: [CategoriaController],
    providers: [CategoriaService],
    exports: [TypeOrmModule]
})
export class CategoriaModule {};