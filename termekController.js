const TermekModel = require('./termekModell');

exports.getTermekek = async (req, res) => {
    try {
        const termekek = await TermekModel.getMindenTermek();
        res.status(200).json(termekek);
    } catch (error) {
        console.error(error);
        res.status(500).json({ uzenet: "Hiba történt a szerveren az adatok lekérdezésekor." });
    }
};

exports.createTermek = async (req, res) => {
    try {
        const { nev, kep, ar, leiras } = req.body;
        
        if (!nev || !kep || !ar) {
            return res.status(400).json({ uzenet: "Név, kép és ár megadása kötelező!" });
        }

        await TermekModel.letrehoz(nev, kep, ar, leiras);
        res.status(201).json({ uzenet: "Termék sikeresen hozzáadva!" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ uzenet: "Hiba történt a termék mentésekor." });
    }
};