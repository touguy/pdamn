import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('deploy_request_info', { schema: 'gitapp' })
export class DeployRequest {
  @PrimaryGeneratedColumn({ name: 'deploy_request_id' })
  id: number;

  @Column({ name: 'repo_owner', length: 20 })
  repoOwner: string;

  @Column({ name: 'repo_name', length: 50 })
  repoName: string;

  @Column({ name: 'pr_id', type: 'bigint' })
  prId: string;

  @Column({ name: 'status_cd', type: 'int4' })
  statusCd: number;

  @Column({ name: 'job_cd', type: 'int4' })
  jobCd: number;

  @Column({ name: 'req_id', length: 20 })
  reqId: string;

  @Column({ name: 'req_title', type: 'text', nullable: true })
  reqTitle: string;

  @Column({ name: 'req_comments', type: 'text', nullable: true })
  reqComments: string;

  @Column({ name: 'res_id', length: 20, nullable: true })
  resId: string;

  @Column({ name: 'res_comments', type: 'text', nullable: true })
  resComments: string;

  @CreateDateColumn({ name: 'create_timestamp', type: 'timestamp' })
  createTimestamp: Date;

  @UpdateDateColumn({ name: 'update_timestamp', type: 'timestamp' })
  updateTimestamp: Date;
}
