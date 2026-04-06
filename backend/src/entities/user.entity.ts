import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({ unique: true, nullable: true })
  email: string;

  @Column({ name: 'gitea_user_id', unique: true })
  giteaUserId: number;

  @Column({ nullable: true })
  profileImg: string;

  @Column({ default: 'user' })
  role: string;

  @Column({ name: 'refresh_token', nullable: true })
  refreshToken: string;

  @CreateDateColumn({ name: 'create_timestamp' })
  createTimestamp: Date;

  @UpdateDateColumn({ name: 'update_timestamp' })
  updateTimestamp: Date;
}
