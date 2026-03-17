document.addEventListener('DOMContentLoaded', () => {

    // --- Système de Tabs (Connexion / Inscription) ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const forms = document.querySelectorAll('.auth-form');
    const slider = document.querySelector('.tab-slider');

    tabBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            // Retirer la classe active de tous
            tabBtns.forEach(b => b.classList.remove('active'));
            forms.forEach(f => f.classList.remove('active'));

            // Ajouter la classe active au clic
            btn.classList.add('active');

            // Afficher le bon formulaire
            const targetId = btn.getAttribute('data-target') + '-form';
            document.getElementById(targetId).classList.add('active');

            // Animer le slider
            slider.style.transform = `translateX(${index * 100}%)`;

            // Réinitialiser les messages d'erreur
            document.querySelectorAll('.error-message').forEach(el => el.innerText = '');
        });
    });

    // --- Afficher / Masquer le mot de passe ---
    const togglePasswords = document.querySelectorAll('.password-toggle');
    togglePasswords.forEach(icon => {
        icon.addEventListener('click', function () {
            // Trouver l'input juste à côté de l'icone
            const input = this.previousElementSibling;
            if (input.type === 'password') {
                input.type = 'text';
                this.classList.remove('ph-eye');
                this.classList.add('ph-eye-slash');
            } else {
                input.type = 'password';
                this.classList.remove('ph-eye-slash');
                this.classList.add('ph-eye');
            }
        });
    });

    // --- Gestion des formulaires avec l'API ---
    const API_URL = "http://127.0.0.1:8000/api";

    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    // Connexion
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const errorEl = document.getElementById('login-error');
        const btn = document.querySelector('.login-btn');

        btn.innerHTML = '<i class="ph ph-spinner-gap spinner"></i> Connexion...';
        btn.disabled = true;

        try {
            // L'appel réel à notre API
            const response = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                // Stocker le pseudo / token dans le localStorage pour le Dashboard
                localStorage.setItem('user_token', data.token || 'token_virtuel_valide');
                localStorage.setItem('user_name', data.message || 'Utilisateur');
                localStorage.setItem('user_role', data.role || 'student');

                // Redirection selon le rôle
                if (data.role === 'admin') {
                    window.location.href = 'admin.html';
                } else {
                    window.location.href = 'plateforme.html';
                }
            } else {
                errorEl.innerText = data.detail || 'Email ou mot de passe incorrect.';
            }

        } catch (error) {
            errorEl.innerText = "Erreur de connexion au serveur.";
            console.error(error);
        } finally {
            btn.innerHTML = 'Se connecter <i class="ph ph-sign-in"></i>';
            btn.disabled = false;
        }
    });

    // Inscription (Simulation rapide)
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const errorEl = document.getElementById('register-error');
        errorEl.style.color = 'var(--accent-success)';
        errorEl.innerText = "Inscription réussie ! Redirection en cours...";

        setTimeout(() => {
            window.location.href = 'plateforme.html';
        }, 1500);
    });

});
