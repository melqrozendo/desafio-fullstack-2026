import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('lojas')
export class Loja {
    // ID como BigInt com Auto-incremento
    @PrimaryGeneratedColumn({ type: 'bigint' })
    codigo!: string;

    @Column()
    nome!: string;

    @CreateDateColumn({ name: 'data_cadastro' })
    data_cadastro!: Date;

    @UpdateDateColumn({ name: 'data_update'})
    data_update!: Date;
}
