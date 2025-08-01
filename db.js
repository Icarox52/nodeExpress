import mysql from 'mysql2'

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'AULADB'
})

connection((err) => {
    if(err) {
        console.log('Erro ao conectar com database', err)
    }

    else {
        console.log('Conectado a database');
    }
})