import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('code_info', { schema: 'gitapp' })
export class CodeInfo {
  @PrimaryColumn({ name: 'code', type: 'int4' })
  code: number;

  @PrimaryColumn({ name: 'code_type', type: 'int4' })
  codeType: number;

  @Column({ name: 'description', type: 'text' })
  description: string;
}
