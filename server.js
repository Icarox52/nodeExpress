import express from 'express'
import usariosRoutes from './routes/usuarios.js'

const app = express();

app.use(express.json())
app.use('/usuarios', usariosRoutes)


app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000')
})