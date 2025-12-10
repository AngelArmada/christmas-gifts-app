const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: 'santa_user',
    host: 'localhost',
    database: 'santa_db',
    password: 'santa_pass',
    port: 6000
});

app.get('/gifts', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM gifts');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error al obtener los regalos');
    }
});

app.listen(3000, () => {
    console.log('Servidor backend escuchando en http://localhost:3000');
});
