import { Loja } from "src/modules/lojas/entities/loja.entity";
import { Marca } from "src/modules/marcas/entities/marca.entity";
import { CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('marca_loja')
export class MarcasLoja {
    @PrimaryGeneratedColumn({ type: 'bigint'})
    codigo!: string;

    @ManyToOne(() => Marca)
    @JoinColumn({ name: 'fk_marca' })
    marca!: Marca;

    @ManyToOne(() => Loja)
    @JoinColumn({ name: 'fk_loja' })
    loja!: Loja;

    @CreateDateColumn()
    data_cadastro!: Date;
}
