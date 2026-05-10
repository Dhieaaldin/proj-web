// JavaScript pour Lumina Café - Version avec "Base de Données" Locale

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Gestion du Formulaire de Contact ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Merci ! Votre message a bien été envoyé.');
            contactForm.reset();
        });
    }

    // --- 2. Gestion de la Modal de Réservation ---
    const modal = document.getElementById('reserve-modal');
    const openBtns = [document.getElementById('open-reserve'), document.getElementById('open-reserve-hero')];
    const closeBtn = document.querySelector('.close-modal');

    // Ouvrir la modal
    openBtns.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.style.display = 'flex';
            });
        }
    });

    // Fermer la modal
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    // Fermer si on clique en dehors de la modal
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // --- 3. Base de Données "JS Fullstack" (Node.js + MySQL) ---
    const API_URL = 'http://localhost:3000/reserve';

    const reserveForm = document.getElementById('reserve-form');
    
    if (reserveForm) {
        reserveForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Préparer les données
            const reservationData = {
                name: document.getElementById('res-name').value,
                date: document.getElementById('res-date').value,
                time: document.getElementById('res-time').value,
                guests: document.getElementById('res-guests').value
            };

            try {
                // Appel au serveur Node.js (JS Direct)
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(reservationData),
                });

                const data = await response.json();

                if (data.status === 'success') {
                    // Feedback visuel premium
                    alert('Félicitations ' + reservationData.name + ' ! ' + data.message);
                    modal.style.display = 'none';
                    reserveForm.reset();
                } else {
                    alert('Erreur : ' + data.message);
                }
            } catch (error) {
                console.error('Erreur Connexion Server:', error);
                alert('Impossible de contacter le serveur Node.js. Assurez-vous d\'avoir lancé "node server.js" dans votre terminal.');
            }
        });
    }
});
