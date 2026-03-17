document.addEventListener('DOMContentLoaded', () => {

    // --- Gestion du Quiz ---
    const optionsGrid = document.getElementById('options-grid');
    const options = document.querySelectorAll('.quiz-option');
    const feedbackBox = document.getElementById('quiz-feedback');
    const nextBtn = document.getElementById('next-lesson-btn');

    options.forEach(option => {
        option.addEventListener('click', function () {
            // Empecher de cliquer plusieurs fois
            if (optionsGrid.classList.contains('answered')) return;

            optionsGrid.classList.add('answered');
            this.classList.add('selected');

            const isCorrect = this.getAttribute('data-correct') === 'true';

            if (isCorrect) {
                // Bonne réponse
                this.classList.add('correct');
                feedbackBox.classList.remove('hidden', 'error');
                feedbackBox.classList.add('success');
                feedbackBox.innerHTML = '<i class="ph-fill ph-check-circle"></i> Excellente réponse ! Leçon validée.';

                // Afficher le bouton pour passer à la suite
                setTimeout(() => {
                    nextBtn.classList.remove('hidden');
                    nextBtn.classList.add('fade-in');
                }, 500);

                // Optionnel : Appel à l'API pour sauvegarder la progression
                validateLessonInAPI();

            } else {
                // Mauvaise réponse
                this.classList.add('incorrect');
                feedbackBox.classList.remove('hidden', 'success');
                feedbackBox.classList.add('error');
                feedbackBox.innerHTML = '<i class="ph-fill ph-x-circle"></i> Oups, ce n\'est pas tout à fait ça. La bonne réponse est en vert.';

                // Optionnel : On pourrait proposer de réessayer après un délai
            }
        });
    });

    // Simulation de validation API
    async function validateLessonInAPI() {
        console.log("-> Envoi des données au serveur pour valider la leçon 2.3");
        // Dans un cas réel:
        /*
        const token = localStorage.getItem('user_token');
        await fetch('http://127.0.0.1:8000/api/progress', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify({ lessonId: '2.3', status: 'completed' })
        });
        */
    }

});
