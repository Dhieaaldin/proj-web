const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

// Configuration Middleware
app.use(cors());
app.use(bodyParser.json());

// Configuration de la connexion MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Par défaut vide sur XAMPP
    database: 'lumina_db'
});

// Connexion à la base de données
db.connect((err) => {
    if (err) {
        console.error('Erreur de connexion MySQL :', err);
        return;
    }
    console.log('Connecté à la base de données MySQL "lumina_cafe"');
});

// Route pour enregistrer une réservation
app.post('/reserve', (req, res) => {
    const { name, date, time, guests } = req.body;

    if (!name || !date || !time || !guests) {
        return res.status(400).json({ status: 'error', message: 'Données incomplètes.' });
    }

    const query = 'INSERT INTO reservations (nom, date_res, heure_res, nb_personnes) VALUES (?, ?, ?, ?)';
    db.query(query, [name, date, time, guests], (err, result) => {
        if (err) {
            console.error('Erreur SQL :', err);
            return res.status(500).json({ status: 'error', message: 'Erreur lors de l\'enregistrement.' });
        }
        res.json({ status: 'success', message: 'Réservation enregistrée avec succès dans MySQL !' });
    });
});

// Lancer le serveur
app.listen(port, () => {
    console.log(`Serveur JS lancé sur http://localhost:${port}`);
});
