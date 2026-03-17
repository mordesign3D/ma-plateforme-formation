document.addEventListener('DOMContentLoaded', () => {

    const API_URL = "http://127.0.0.1:8000/api";

    // --- Sécurité basique Frontend ---
    if (!localStorage.getItem('user_token')) {
        // Redirection si non connecté
        window.location.href = "login.html";
        return;
    }

    // Afficher le nom de l'utilisateur si existant
    const currentName = localStorage.getItem('user_name');
    if (currentName) {
        document.querySelectorAll('.user-name').forEach(el => el.innerText = currentName);
        const welcomeTitle = document.querySelector('.banner-content h1');
        if (welcomeTitle) welcomeTitle.innerHTML = `Prêt à coder, <span>${currentName}</span> ?`;
    }

    // Fonction main pour charger les données et initialiser l'UI
    async function initDashboard() {
        try {
            // 1. Récupération des statistiques
            const statsResp = await fetch(`${API_URL}/stats`);
            if (statsResp.ok) {
                const stats = await statsResp.json();
                updateStatsUI(stats);
            }

            // 2. Récupération des modules
            const modulesResp = await fetch(`${API_URL}/modules`);
            if (modulesResp.ok) {
                const modules = await modulesResp.json();
                renderModules(modules);
            }

            // 3. Initialiser les animations une fois les données (éventuellement) chargées
            initAnimations();
        } catch (error) {
            console.error("Erreur de connexion avec le backend Python:", error);
            initAnimations(); // On anime quand même si le backend est hors ligne
        }
    }

    function renderModules(modules) {
        const grid = document.querySelector('.modules-grid');
        if (!grid) return;

        grid.innerHTML = ''; // Vider le conteneur

        modules.forEach(mod => {
            let statusHtml = '';
            let btnHtml = '';
            let progressHtml = '';
            let activeClass = '';
            let lockedClass = '';

            if (mod.status === 'completed') {
                statusHtml = `<div class="module-status"><i class="ph-fill ph-check-circle"></i> Terminé</div>`;
                activeClass = 'completed';
                progressHtml = `
                    <div class="progress-container">
                        <div class="progress-bar-bg"><div class="progress-fill" style="width: 100%;"></div></div>
                        <span class="progress-text">100%</span>
                    </div>`;
            } else if (mod.status === 'in-progress') {
                statusHtml = `<div class="module-status in-progress"><i class="ph-fill ph-spinner-gap spinner"></i> En cours</div>`;
                activeClass = 'active';
                progressHtml = `
                    <div class="progress-container">
                        <div class="progress-bar-bg"><div class="progress-fill active-gradient" style="width: ${mod.progress_percent}%;"></div></div>
                        <span class="progress-text">${mod.progress_percent}%</span>
                    </div>`;
                btnHtml = `<a href="module.html" class="btn btn-outline btn-full mt-3">Continuer</a>`;
            } else {
                statusHtml = `<div class="module-status locked"><i class="ph-fill ph-lock-key"></i> Verrouillé</div>`;
                lockedClass = 'locked';
            }

            const card = document.createElement('div');
            card.className = `module-card glass-panel ${activeClass} ${lockedClass}`;

            card.innerHTML = `
                ${statusHtml}
                <div class="module-icon ${activeClass}"><i class="ph-duotone ${mod.icon}"></i></div>
                <h3 class="module-title">${mod.title}</h3>
                <p class="module-desc">${mod.desc}</p>
                ${progressHtml}
                ${btnHtml}
            `;

            grid.appendChild(card);
        });
    }

    function updateStatsUI(stats) {
        const statValues = document.querySelectorAll('.stat-value');
        if (statValues.length >= 4) {
            statValues[0].innerText = stats.hours_learned;
            statValues[1].innerText = stats.lessons_completed;
            statValues[2].innerText = `${stats.consecutive_days} Jours`;
            statValues[3].innerText = `${stats.total_xp} XP`;
        }

        const bannerText = document.querySelector('.banner-content p');
        if (bannerText) {
            bannerText.innerText = `Continues sur ta lancée ! Tu es à ${stats.current_module.progress_percent}% de maîtriser ${stats.current_module.title}.`;
        }
    }

    // Fonction d'animation extraite
    function initAnimations() {
        // Animation d'apparition des cartes (Scroll Reveal basique)
        const observerOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 100 * index);
                }
            });
        }, observerOptions);

        const cards = document.querySelectorAll('.module-card, .stat-card');
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            observer.observe(card);
        });

        // Animation des barres de progression
        const progressFills = document.querySelectorAll('.progress-fill');
        progressFills.forEach(fill => {
            const targetWidth = fill.style.width;
            fill.style.width = '0%';

            setTimeout(() => {
                fill.style.width = targetWidth;
            }, 500);
        });
    }

    // Lancement de l'initialisation
    initDashboard();

    // 2. Gestion de la navbar au click (simulation)
    const navItems = document.querySelectorAll('aside .nav-item:not(.logout)');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();

            // Retirer active partout
            navItems.forEach(nav => nav.classList.remove('active'));

            // Ajouter active
            item.classList.add('active');
        });
    });

    // 3. Animation des barres de progression au chargement
    const progressFills = document.querySelectorAll('.progress-fill');
    progressFills.forEach(fill => {
        const targetWidth = fill.style.width;
        fill.style.width = '0%';

        setTimeout(() => {
            fill.style.width = targetWidth;
        }, 500);
    });

});
