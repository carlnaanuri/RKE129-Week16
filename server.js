const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {

    const jsonFilePath = path.join(__dirname, 'data', 'descriptionCv.json');

    fs.readFile(jsonFilePath, 'utf8', (err, data) => {
        if (err) {
            console.error("Viga faili lugemisel:", err);
            return res.status(500).send("Andmete laadimine ebaõnnestus");
        }
        const jsonData = JSON.parse(data);

        res.render('index', { cv: jsonData });
    });
});

app.listen(PORT, () => {
    console.log(`Server töötab pordis ${PORT}`);
});

