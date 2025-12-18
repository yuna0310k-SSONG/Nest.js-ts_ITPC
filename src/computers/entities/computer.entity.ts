import { Usages } from 'src/usages/entities/usage.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity('computers', { schema: 'itpc' })
export class Computers {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id' })
  id: number;

  @Column('varchar', { name: 'spec', length: 200 })
  spec: string;

  @Column('int', { name: 'price', nullable: true })
  price: number | null;

  @Column('enum', { name: 'status', enum: ['양호', '고장', '수리중'] })
  status: '양호' | '고장' | '수리중';

  @OneToMany(() => Usages, (usages) => usages.computer)
  usages: Usages[];
}
