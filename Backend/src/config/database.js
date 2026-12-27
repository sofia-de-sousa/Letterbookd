import { Pool } from 'pg'

const dbUser = process.env.DB_USER
const dbHost = process.env.DB_HOST
const dbName = process.env.DB_NAME
const dbPort = process.env.DB_PORT
const dbPassword = process.env.DB_PASSWORD

const pool = new Pool({
    user: dbUser,
    host: dbHost,
    database: dbName,
    port: dbPort,
    password: dbPassword    
})

export default pool