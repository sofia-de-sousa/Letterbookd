import express from 'express' 
import userRoutes from './src/routes/userRoutes.js'
import pool from './src/config/database.js'

const app = express()

async function testDatabase() {
    try {
        const result = await pool.query('SELECT NOW()')
        console.log(result.rows)
    } catch(error) {
        console.log(error)
    }
}

testDatabase()

app.use(express.json())
app.use('/users', userRoutes)

app.get('/', (req, res) => {
    res.send('Bem vindo ao Letterbookd')
})


app.listen(3000, () => {
    console.log('Servidor iniciado em http://localhost:3000')
})

