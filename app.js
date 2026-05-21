const express = require('express');
const mysql = require('mysql2');

const app = express();

function connectWithRetry() {

    const connection = mysql.createConnection({
        host: 'db',
        user: 'root',
        password: 'root',
        database: 'isurdb'
    });

    connection.connect((err) => {

        if (err) {
            console.log('Esperando MySQL...');
            setTimeout(connectWithRetry, 5000);
        } else {

            console.log('Conectado a MySQL');

            app.get('/', (req, res) => {

                connection.query('SELECT * FROM usuarios', (err, results) => {

                    if (err) {
                        return res.send("Error DB");
                    }

                    res.send(results);
                });

            });

            app.listen(3000, () => {
                console.log('Servidor corriendo en puerto 3000');
            });
        }
    });
}

connectWithRetry();