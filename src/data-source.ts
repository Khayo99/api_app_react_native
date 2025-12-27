import { DataSource } from 'typeorm'
import * as dotenv from 'dotenv'
import { Configuration } from './entities/Configuration'
import { FeatureFlag } from './entities/FeatureFlag'
import { AuditLog } from './entities/AuditLog'

dotenv.config()

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_DATABASE || 'app_config_db',
  synchronize: true,
  logging: false,
  entities: [Configuration, FeatureFlag, AuditLog],
  migrations: [],
  subscribers: []
})
