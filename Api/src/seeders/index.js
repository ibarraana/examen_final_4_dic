import { sequelize, testConnection } from '../config/database.js'
import modeloVacioSeeders from './modeloVacioSeeders.js'

const runSeeds = async () => {
  try {
    console.log('--- Iniciando Proceso de Seeding Global ---')
    
    await testConnection()
    
    await sequelize.sync({ force: false })
    
    await modeloVacioSeeders.up()

    console.log('✅ Todos los seeders se ejecutaron con éxito.')
    process.exit(0);
  } catch (error) {
    console.error('💥 Error durante el proceso de seeding:', error)
    process.exit(1)
  }
}

runSeeds()