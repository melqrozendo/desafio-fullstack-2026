import { Produto } from "src/modules/produtos/entities/produto.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('produtos_img')
export class ProdutosImg {
    @PrimaryGeneratedColumn({ type: 'bigint' })
    codigo!: string;
    
    @ManyToOne(() => Produto, (produto) => produto.imagens)
    @JoinColumn({ name: 'fk_produto' })
    produto!: Produto

    @Column()
    path!: string;

    @CreateDateColumn()
    data_upload!: Date;
}
