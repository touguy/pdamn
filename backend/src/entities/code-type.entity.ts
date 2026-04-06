import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('code_type', { schema: 'gitapp' })
export class CodeType {
  @PrimaryColumn({ name: 'code_type', type: 'int4' })
  codeType: number;

  @Column({ name: 'name', type: 'varchar', length: 50 })
  name: string;

  @Column({ name: 'description', type: 'text', nullable: true })
  description: string;
}
