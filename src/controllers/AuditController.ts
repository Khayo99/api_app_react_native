import { Request, Response } from 'express'
import { AuditService } from '../services/AuditService'
import { successResponse, errorResponse } from '../utils/responseHandler'

const auditService = new AuditService()

export class AuditController {
  async findAll(req: Request, res: Response): Promise<Response> {
    try {
      const { entityType, entityId } = req.query

      const logs = await auditService.getLogs(
        entityType as string,
        entityId as string
      )

      return successResponse(
        res,
        logs,
        'Logs de auditoria listados com sucesso'
      )
    } catch (error) {
      console.error(error)
      return errorResponse(res, 'Erro ao buscar logs de auditoria', 500)
    }
  }
}
