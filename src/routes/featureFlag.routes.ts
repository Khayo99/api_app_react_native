import { Router } from 'express'
import { FeatureFlagController } from '../controllers/FeatureFlagController'

const router = Router()
const controller = new FeatureFlagController()

router.post('/', (req, res) => controller.create(req, res))
router.get('/', (req, res) => controller.findAll(req, res))
router.get('/:id', (req, res) => controller.findOne(req, res))
router.get('/name/:name', (req, res) => controller.findByName(req, res))
router.put('/:id', (req, res) => controller.update(req, res))
router.post('/:id/toggle', (req, res) => controller.toggle(req, res))
router.delete('/:id', (req, res) => controller.delete(req, res))

export default router
