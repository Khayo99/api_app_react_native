import { AppDataSource } from '../data-source'
import { AuditLog } from '../entities/AuditLog'

export class AuditService {
  private auditLogRepository = AppDataSource.getRepository(AuditLog)

  async createLog(
    entityType: string,
    entityId: string,
    action: string,
    oldValue?: string,
    newValue?: string,
    changedBy?: string
  ): Promise<AuditLog> {
    const log = this.auditLogRepository.create({
      entityType,
      entityId,
      action,
      oldValue,
      newValue,
      changedBy
    })

    return await this.auditLogRepository.save(log)
  }

  async getLogs(entityType?: string, entityId?: string): Promise<AuditLog[]> {
    const query: any = {}

    if (entityType) query.entityType = entityType
    if (entityId) query.entityId = entityId

    const logs = await this.auditLogRepository.find({
      where: query,
      order: { timestamp: 'DESC' }
    })

    return logs.map(log => ({
      ...log,
      oldValue: log.oldValue ? JSON.parse(log.oldValue) : null,
      newValue: log.newValue ? JSON.parse(log.newValue) : null
    }))
  }
}
