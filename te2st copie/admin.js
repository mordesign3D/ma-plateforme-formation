document.addEventListener('DOMContentLoaded', () => {

    // --- Sécurité Frontend Administrateur ---
    const userRole = localStorage.getItem('user_role');
    const userToken = localStorage.getItem('user_token');

    // Vérifier si connecté et si c'est bien un admin
    if (!userToken || userRole !== 'admin') {
        alert("Accès refusé. Vous devez être administrateur pour voir cette page.");
        window.location.href = "login.html";
        return;
    }

    // Afficher le nom de l'administrateur
    const currentName = localStorage.getItem('user_name');
    if (currentName) {
        document.getElementById('admin-name').innerText = currentName;
    }

    // --- Gestion de la déconnexion ---
    document.getElementById('admin-logout').addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('user_token');
        localStorage.removeItem('user_name');
        localStorage.removeItem('user_role');
        window.location.href = "login.html";
    });

});
