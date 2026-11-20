const express = require('express');
const path = require('path');
const eventRoutes = require('./routes/eventRoutes');

const app = express();
const port = process.env.PORT || 3000;

// EJS als Template-Engine festlegen und Views-Ordner definieren
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Formulardaten (application/x-www-form-urlencoded) auslesen
app.use(express.urlencoded({
    extended: false
}));

// Routen einbinden
app.use('/', eventRoutes);

// Server nur starten, wenn die Datei direkt ausgeführt wird.
// So kann die App in automatisierten Tests (z. B. mit supertest) importiert werden.
if (require.main === module) {
    app.listen(port, () => {
        console.log(`Event manager running on http://localhost:${port}`);
    });
}

module.exports = app;