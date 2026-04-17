import { Loja } from "src/modules/lojas/entities/loja.entity";
import { Marca } from "src/modules/marcas/entities/marca.entity";
import { ProdutosImg } from "src/modules/produtos-img/entities/produtos-img.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('produtos')
export class Produto {
    // ID como BigInt com Auto-incremento
    @PrimaryGeneratedColumn({ type: 'bigint' })
    codigo!: string;

    @ManyToOne(() => Marca)
    @JoinColumn({ name: 'fk_marca' })
    marca!: Marca;

    @ManyToOne(() => Loja)
    @JoinColumn({ name: 'fk_loja'})
    loja!: Loja;

    @Column()
    modelo!: string;

    @Column()
    versao!: string;

    @Column()
    ano!: string;

    @Column({ type: 'int', default: 0 })
    quilometragem!: number;

    @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
    valor!: number;

    @Column({ type: 'text', nullable: true })
    descricao!: string;

    @CreateDateColumn({ name: 'data_cadastro' })
    data_cadastro!: Date;

    @UpdateDateColumn({ name: 'data_update'})
    data_update!: Date;

    @OneToMany(() => ProdutosImg, (imagem) => imagem.produto)
    imagens!: ProdutosImg[];
}
