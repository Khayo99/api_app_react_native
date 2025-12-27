import { Response } from 'express'

export interface ApiResponse<T = any> {
  operationStatus: 'SUCCESS' | 'ERROR'
  message: string
  data?: T
}

export const successResponse = <T>(
  res: Response,
  data: T,
  message: string = 'Operação realizada com sucesso',
  statusCode: number = 200
) => {
  const response: ApiResponse<T> = {
    operationStatus: 'SUCCESS',
    message,
    data
  }
  return res.status(statusCode).json(response)
}

export const errorResponse = (
  res: Response,
  message: string = 'Erro ao processar requisição',
  statusCode: number = 500,
  data?: any
) => {
  const response: ApiResponse = {
    operationStatus: 'ERROR',
    message,
    ...(data && { data })
  }
  return res.status(statusCode).json(response)
}
