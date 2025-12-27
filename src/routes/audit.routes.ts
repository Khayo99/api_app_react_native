import { Router } from 'express'
import { AuditController } from '../controllers/AuditController'

const router = Router()
const controller = new AuditController()

router.get('/', (req, res) => controller.findAll(req, res))

export default router
