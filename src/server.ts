import 'reflect-metadata'
import express from 'express'
import cors from 'cors'
import * as dotenv from 'dotenv'
import { AppDataSource } from './data-source'
import routes from './routes'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.use('/api', routes)

const connectWithRetry = async (maxRetries = 5, delay = 3000) => {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(
        `Tentativa ${attempt}/${maxRetries} de conexão com o banco de dados...`
      )
      await AppDataSource.initialize()
      console.log('Banco de dados conectado com sucesso!')

      app.listen(PORT, () => {
        console.log(`🚀 Servidor rodando na porta ${PORT}`)
      })

      return
    } catch (error: any) {
      console.error(`Tentativa ${attempt}/${maxRetries} falhou:`, error.message)

      if (attempt === maxRetries) {
        console.error(
          'Não foi possível conectar ao banco de dados após todas as tentativas'
        )
        process.exit(1)
      }

      console.log(`Aguardando ${delay / 1000}s antes da próxima tentativa...`)
      await new Promise(resolve => setTimeout(resolve, delay))
    }
  }
}

connectWithRetry()
