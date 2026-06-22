// ===== MENU RESPONSIVE =====
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Fermer le menu au clic sur un lien
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ===== DARK MODE =====
const darkBtn = document.getElementById('darkBtn');

darkBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    darkBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// ===== BOUTON RETOUR EN HAUT =====
const topBtn = document.getElementById('topBtn');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        topBtn.style.display = 'block';
    } else {
        topBtn.style.display = 'none';
    }
});

topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== FILTRAGE DES PROJETS =====
const filtreBtns = document.querySelectorAll('.filtre-btn');
const projets = document.querySelectorAll('.projet-card');

filtreBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Activer le bouton cliqué
        filtreBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projets.forEach(projet => {
            if (filter === 'all' || projet.getAttribute('data-category') === filter) {
                projet.style.display = 'block';
            } else {
                projet.style.display = 'none';
            }
        });
    });
});

// ===== VALIDATION DU FORMULAIRE =====
const form = document.getElementById('contactForm');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Récupérer les valeurs
    const nom = document.getElementById('nom').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Réinitialiser les erreurs
    document.getElementById('errNom').textContent = '';
    document.getElementById('errEmail').textContent = '';
    document.getElementById('errMessage').textContent = '';
    document.getElementById('success').textContent = '';

    let valide = true;

    // Validation du nom
    if (nom === '') {
        document.getElementById('errNom').textContent = 'Le nom est requis.';
        valide = false;
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
        document.getElementById('errEmail').textContent = "L'email est requis.";
        valide = false;
    } else if (!emailRegex.test(email)) {
        document.getElementById('errEmail').textContent = "L'email n'est pas valide.";
        valide = false;
    }

    // Validation du message
    if (message === '') {
        document.getElementById('errMessage').textContent = 'Le message est requis.';
        valide = false;
    }

    // Si tout est valide
    if (valide) {
        document.getElementById('success').textContent = 'Message envoyé avec succès ! ✅';
        form.reset();
    }
});