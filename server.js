const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    // Loeme andmed uuest failist descriptionCv.json
    const jsonFilePath = path.join(__dirname, 'data', 'descriptionCv.json');

    fs.readFile(jsonFilePath, 'utf8', (err, data) => {
        if (err) {
            console.error("Viga faili lugemisel:", err);
            return res.status(500).send("Andmete laadimine ebaõnnestus");
        }
        const jsonData = JSON.parse(data);
        // Saadame andmed EJS-i nimega 'recipe' (et ühtiks su sooviga)
        res.render('index', { recipe: jsonData });
    });
});

app.listen(PORT, () => {
    console.log(`Server töötab pordis ${PORT}`);
});