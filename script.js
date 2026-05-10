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

    // --- 3. "Base de Données" JS (localStorage) ---
    const DB_KEY = 'lumina_db';

    const db = {
        save: (data) => {
            const reservations = db.get();
            reservations.push({
                ...data,
                id: Date.now(),
                timestamp: new Date().toISOString()
            });
            localStorage.setItem(DB_KEY, JSON.stringify(reservations));
        },
        get: () => {
            const data = localStorage.getItem(DB_KEY);
            return data ? JSON.parse(data) : [];
        }
    };

    const reserveForm = document.getElementById('reserve-form');

    if (reserveForm) {
        reserveForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Préparer les données
            const reservationData = {
                name: document.getElementById('res-name').value,
                date: document.getElementById('res-date').value,
                time: document.getElementById('res-time').value,
                guests: document.getElementById('res-guests').value
            };

            try {
                // Opération "Directe" sur la BD JS
                db.save(reservationData);

                // Feedback visuel premium
                alert('Félicitations ' + reservationData.name + ' ! Votre réservation pour le ' + reservationData.date + ' à ' + reservationData.time + ' a été enregistrée directement dans la base de données locale JS.');

                modal.style.display = 'none';
                reserveForm.reset();

                // Log pour démo
                console.log('Base de données à jour :', db.get());
            } catch (error) {
                console.error('Erreur DB:', error);
                alert('Désolé, une erreur est survenue lors de l\'enregistrement local.');
            }
        });
    }
});
