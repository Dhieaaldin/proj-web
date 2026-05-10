-- Script de création de la base de données
CREATE DATABASE IF NOT EXISTS lumina_cafe;
USE lumina_cafe;

CREATE TABLE IF NOT EXISTS reservations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    date_res DATE NOT NULL,
    heure_res TIME NOT NULL,
    nb_personnes INT NOT NULL,
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
