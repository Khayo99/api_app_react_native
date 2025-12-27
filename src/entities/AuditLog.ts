import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn
} from 'typeorm'

@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn('uuid')
  id!: string

  @Column()
  entityType!: string

  @Column()
  entityId!: string

  @Column()
  action!: string // Tipo da ação: 'create', 'update', 'delete'

  @Column('text', { nullable: true })
  oldValue?: string

  @Column('text', { nullable: true })
  newValue?: string

  @Column({ nullable: true })
  changedBy?: string

  @CreateDateColumn()
  timestamp!: Date
}
