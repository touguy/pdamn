import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('approve_line_template', { schema: 'gitapp' })
export class ApproveLineTemplate {
  @PrimaryGeneratedColumn({ name: 'line_template_id' })
  id: number;

  @Column({ name: 'req_id', length: 20 })
  reqId: string;

  @Column({ name: 'line_name', length: 30 })
  lineName: string;

  @Column({ name: 'line_data', type: 'jsonb', nullable: true })
  lineData: any;
}
