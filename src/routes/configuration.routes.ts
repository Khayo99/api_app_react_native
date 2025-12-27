import { Router } from 'express'
import { ConfigurationController } from '../controllers/ConfigurationController'

const router = Router()
const controller = new ConfigurationController()

router.post('/', (req, res) => controller.create(req, res))
router.get('/', (req, res) => controller.findAll(req, res))
router.get('/:id', (req, res) => controller.findOne(req, res))
router.get('/key/:key', (req, res) => controller.findByKey(req, res))
router.put('/:id', (req, res) => controller.update(req, res))
router.delete('/:id', (req, res) => controller.delete(req, res))

export default router
