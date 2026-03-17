// Exécution immédiate pour éviter le flash blanc/noir au chargement de la page
const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
}

document.addEventListener('DOMContentLoaded', () => {
    const themeBtns = document.querySelectorAll('.theme-toggle'); // Gère plusieurs boutons si nécessaire

    // Initialiser les icones des boutons
    themeBtns.forEach(btn => {
        const icon = btn.querySelector('i');
        if (savedTheme === 'light') {
            icon.classList.remove('ph-moon');
            icon.classList.add('ph-sun');
        } else {
            icon.classList.remove('ph-sun');
            icon.classList.add('ph-moon');
        }

        // Ecouteur d'événement sur chaque bouton
        btn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            // Appliquer dynamiquement
            if (newTheme === 'light') {
                document.documentElement.setAttribute('data-theme', 'light');
            } else {
                document.documentElement.removeAttribute('data-theme');
            }

            // Sauvegarder
            localStorage.setItem('theme', newTheme);

            // Mettre à jour toutes les icones (si on a la sidebar et un top-header par ex)
            document.querySelectorAll('.theme-toggle i').forEach(i => {
                i.className = newTheme === 'light' ? 'ph ph-sun' : 'ph ph-moon';
            });
        });
    });
});
