import { Router } from 'express'
import configurationRoutes from './configuration.routes'
import featureFlagRoutes from './featureFlag.routes'
import auditRoutes from './audit.routes'

const router = Router()

router.use('/configurations', configurationRoutes)
router.use('/feature-flags', featureFlagRoutes)
router.use('/audit', auditRoutes)

router.get('/health', (req, res) => {
  res.json({
    operationStatus: 'SUCCESS',
    message: 'API está funcionando corretamente',
    data: { status: 'ok', timestamp: new Date().toISOString() }
  })
})

export default router
