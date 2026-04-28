const express = require('express');
const cors = require('cors');
const termekRoutes = require('./termekRoutes');

const app = express();
const PORT = 3000;


app.use(cors());
app.get('/teszt', (req, res) => {
    res.send('A szerver tökéletesen működik!');
});
app.use(express.json());

app.use('/api/termekek', termekRoutes);


app.listen(PORT, () => {
    console.log(`A szerver sikeresen elindult a http://localhost:${PORT} címen.`);
});