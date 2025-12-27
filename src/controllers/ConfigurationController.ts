import { Request, Response } from 'express'
import { AppDataSource } from '../data-source'
import { Configuration } from '../entities/Configuration'
import { AuditService } from '../services/AuditService'
import { successResponse, errorResponse } from '../utils/responseHandler'

const configRepository = AppDataSource.getRepository(Configuration)
const auditService = new AuditService()

export class ConfigurationController {
  async create(req: Request, res: Response): Promise<Response> {
    try {
      const { key, value, description } = req.body

      if (!key || !value) {
        return errorResponse(res, 'Key e value são obrigatórios', 400)
      }

      const existingConfig = await configRepository.findOne({ where: { key } })
      if (existingConfig) {
        return errorResponse(res, 'Configuração com essa key já existe', 409)
      }

      const config = configRepository.create({ key, value, description })
      await configRepository.save(config)

      await auditService.createLog(
        'configuration',
        config.id,
        'create',
        undefined,
        JSON.stringify({ key, value, description })
      )

      return successResponse(
        res,
        config,
        'Configuração criada com sucesso',
        201
      )
    } catch (error) {
      console.error(error)
      return errorResponse(res, 'Erro ao criar configuração', 500)
    }
  }

  async findAll(req: Request, res: Response): Promise<Response> {
    try {
      const configs = await configRepository.find()
      return successResponse(res, configs, 'Configurações listadas com sucesso')
    } catch (error) {
      console.error(error)
      return errorResponse(res, 'Erro ao buscar configurações', 500)
    }
  }

  async findOne(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params
      const config = await configRepository.findOne({ where: { id } })

      if (!config) {
        return errorResponse(res, 'Configuração não encontrada', 404)
      }

      console.log(config)

      return successResponse(res, config, 'Configuração encontrada com sucesso')
    } catch (error) {
      console.error(error)
      return errorResponse(res, 'Erro ao buscar configuração', 500)
    }
  }

  async findByKey(req: Request, res: Response): Promise<Response> {
    try {
      const { key } = req.params
      const config = await configRepository.findOne({ where: { key } })

      if (!config) {
        return errorResponse(res, 'Configuração não encontrada', 404)
      }

      return successResponse(res, config, 'Configuração encontrada com sucesso')
    } catch (error) {
      console.error(error)
      return errorResponse(res, 'Erro ao buscar configuração', 500)
    }
  }

  async update(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params
      const { value, description } = req.body

      const config = await configRepository.findOne({ where: { id } })
      if (!config) {
        return errorResponse(res, 'Configuração não encontrada', 404)
      }

      const oldValue = JSON.stringify({
        value: config.value,
        description: config.description
      })

      if (value !== undefined) config.value = value
      if (description !== undefined) config.description = description

      await configRepository.save(config)

      await auditService.createLog(
        'configuration',
        config.id,
        'update',
        oldValue,
        JSON.stringify({ value: config.value, description: config.description })
      )

      return successResponse(res, config, 'Configuração atualizada com sucesso')
    } catch (error) {
      console.error(error)
      return errorResponse(res, 'Erro ao atualizar configuração', 500)
    }
  }

  async delete(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params

      const config = await configRepository.findOne({ where: { id } })
      if (!config) {
        return errorResponse(res, 'Configuração não encontrada', 404)
      }

      const oldValue = JSON.stringify(config)
      await configRepository.remove(config)

      await auditService.createLog(
        'configuration',
        id,
        'delete',
        oldValue,
        undefined
      )

      return successResponse(
        res,
        null,
        'Configuração deletada com sucesso',
        200
      )
    } catch (error) {
      console.error(error)
      return errorResponse(res, 'Erro ao deletar configuração', 500)
    }
  }
}
