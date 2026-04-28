const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'webshop',
    port: '3306'
});

const db = pool.promise();

module.exports = db;