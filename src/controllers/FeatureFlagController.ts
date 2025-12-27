import { Request, Response } from 'express'
import { AppDataSource } from '../data-source'
import { FeatureFlag } from '../entities/FeatureFlag'
import { AuditService } from '../services/AuditService'
import { successResponse, errorResponse } from '../utils/responseHandler'

const featureFlagRepository = AppDataSource.getRepository(FeatureFlag)
const auditService = new AuditService()

export class FeatureFlagController {
  async create(req: Request, res: Response): Promise<Response> {
    try {
      const { name, enabled, description } = req.body

      if (!name) {
        return errorResponse(res, 'Name é obrigatório', 400)
      }

      const existingFlag = await featureFlagRepository.findOne({
        where: { name }
      })
      if (existingFlag) {
        return errorResponse(res, 'Feature flag com esse nome já existe', 409)
      }

      const flag = featureFlagRepository.create({
        name,
        enabled: enabled || false,
        description
      })
      await featureFlagRepository.save(flag)

      await auditService.createLog(
        'feature_flag',
        flag.id,
        'create',
        undefined,
        JSON.stringify({ name, enabled: flag.enabled, description })
      )

      return successResponse(res, flag, 'Feature flag criada com sucesso', 201)
    } catch (error) {
      console.error(error)
      return errorResponse(res, 'Erro ao criar feature flag', 500)
    }
  }

  async findAll(req: Request, res: Response): Promise<Response> {
    try {
      const flags = await featureFlagRepository.find()
      return successResponse(res, flags, 'Feature flags listadas com sucesso')
    } catch (error) {
      console.error(error)
      return errorResponse(res, 'Erro ao buscar feature flags', 500)
    }
  }

  async findOne(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params
      const flag = await featureFlagRepository.findOne({ where: { id } })

      if (!flag) {
        return errorResponse(res, 'Feature flag não encontrada', 404)
      }

      return successResponse(res, flag, 'Feature flag encontrada com sucesso')
    } catch (error) {
      console.error(error)
      return errorResponse(res, 'Erro ao buscar feature flag', 500)
    }
  }

  async findByName(req: Request, res: Response): Promise<Response> {
    try {
      const { name } = req.params
      const flag = await featureFlagRepository.findOne({ where: { name } })

      if (!flag) {
        return errorResponse(res, 'Feature flag não encontrada', 404)
      }

      return successResponse(res, flag, 'Feature flag encontrada com sucesso')
    } catch (error) {
      console.error(error)
      return errorResponse(res, 'Erro ao buscar feature flag', 500)
    }
  }

  async update(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params
      const { enabled, description } = req.body

      const flag = await featureFlagRepository.findOne({ where: { id } })
      if (!flag) {
        return errorResponse(res, 'Feature flag não encontrada', 404)
      }

      const oldValue = JSON.stringify({
        enabled: flag.enabled,
        description: flag.description
      })

      if (enabled !== undefined) flag.enabled = enabled
      if (description !== undefined) flag.description = description

      await featureFlagRepository.save(flag)

      await auditService.createLog(
        'feature_flag',
        flag.id,
        'update',
        oldValue,
        JSON.stringify({ enabled: flag.enabled, description: flag.description })
      )

      return successResponse(res, flag, 'Feature flag atualizada com sucesso')
    } catch (error) {
      console.error(error)
      return errorResponse(res, 'Erro ao atualizar feature flag', 500)
    }
  }

  async toggle(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params

      const flag = await featureFlagRepository.findOne({ where: { id } })
      if (!flag) {
        return errorResponse(res, 'Feature flag não encontrada', 404)
      }

      const oldValue = JSON.stringify({ enabled: flag.enabled })
      flag.enabled = !flag.enabled
      await featureFlagRepository.save(flag)

      await auditService.createLog(
        'feature_flag',
        flag.id,
        'toggle',
        oldValue,
        JSON.stringify({ enabled: flag.enabled })
      )

      return successResponse(res, flag, 'Feature flag alternada com sucesso')
    } catch (error) {
      console.error(error)
      return errorResponse(res, 'Erro ao alternar feature flag', 500)
    }
  }

  async delete(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params

      const flag = await featureFlagRepository.findOne({ where: { id } })
      if (!flag) {
        return errorResponse(res, 'Feature flag não encontrada', 404)
      }

      const oldValue = JSON.stringify(flag)
      await featureFlagRepository.remove(flag)

      await auditService.createLog(
        'feature_flag',
        id,
        'delete',
        oldValue,
        undefined
      )

      return successResponse(
        res,
        null,
        'Feature flag deletada com sucesso',
        200
      )
    } catch (error) {
      console.error(error)
      return errorResponse(res, 'Erro ao deletar feature flag', 500)
    }
  }
}
