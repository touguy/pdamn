import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('modify_log', { schema: 'gitapp' })
export class ModifyLog {
  @PrimaryGeneratedColumn({ name: 'log_id' })
  id: number;

  @Column({ name: 'modifier', type: 'text' })
  modifier: string;

  @Column({ name: 'target', type: 'text' })
  target: string;

  @Column({ name: 'type', type: 'text' })
  type: string;

  @Column({ name: 'content', type: 'text' })
  content: string;

  @CreateDateColumn({ name: 'create_timestamp', type: 'timestamp' })
  createTimestamp: Date;

  @Column({ name: 'etc', type: 'text', nullable: true })
  etc: string;
}
