const db = require('./db');

class TermekModel {
    static async getMindenTermek() {
        const [rows] = await db.query('SELECT * FROM termekek');
        return rows;
    }

    static async letrehoz(nev, kep, ar, leiras) {
        const [eredmeny] = await db.query(
            'INSERT INTO termekek (nev, kep, ar, leiras) VALUES (?, ?, ?, ?)',
            [nev, kep, ar, leiras]
        );
        return eredmeny;
    }
}

module.exports = TermekModel;