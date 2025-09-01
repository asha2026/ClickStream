// Handles inline sub-card display on the Programs page
(function() {
    const subCardData = {
        melange: [
            'Sports',
            'Project Gurukul',
            'CAISY',
            'Learning Quiz',
            'Leaderboard',
            'Announcements',
            "What's New",
        ],
        // Add other programs with sub-cards here
        // 'purple-studio': ['Subcard A', 'Subcard B'],
    };

    function init() {
        const programGrid = document.getElementById('programs-grid');
        if (!programGrid) return;

        const programCards = programGrid.querySelectorAll('.program-card');
        programCards.forEach(card => {
            card.addEventListener('click', function(event) {
                const programId = this.dataset.program;

                // Check if this program has sub-cards
                if (subCardData[programId]) {
                    // Prevent the default navigation from app.js
                    event.stopImmediatePropagation();
                    renderSubCards(programId);
                } 
                // If no sub-cards, the default click handler in app.js will navigate
            }, true); // Use capture phase to intercept before app.js
        });
    }

    function renderSubCards(programId) {
        const container = document.getElementById('inline-subcard-view');
        const grid = document.getElementById('inline-subcards-grid');
        const title = document.getElementById('inline-subcard-title');
        if (!container || !grid || !title) return;

        // Clear previous sub-cards
        grid.innerHTML = '';

        // Set title
        const programCard = document.querySelector(`.program-card[data-program='${programId}']`);
        const programTitle = programCard ? programCard.querySelector('.card-title').textContent : 'Sub-items';
        title.textContent = programTitle;

        // Get sub-cards and render them
        const subcards = subCardData[programId];
        subcards.forEach(name => {
            const card = document.createElement('div');
            card.className = 'program-card'; // Use main card UI
            card.innerHTML = `
                <div class="card-content">
                    <h3 class="card-title">${name}</h3>
                </div>
                <div class="card-bottom-bar" style="background-color: #818cf8;"></div>
            `; // Using a slightly different purple for the bar
            card.addEventListener('click', () => {
                // On sub-card click, navigate to the new flow page
                //window.location.href = `program-flow.html?program=${programId}&subcard=${encodeURIComponent(name)}`;
                window.location.href = `index.html?page=program-flow&program=${programId}&subcard=${encodeURIComponent(name)}`;
            });
            grid.appendChild(card);
        });

        // Show the container and scroll to it
        container.style.display = 'block';
        container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Wait for the main app to initialize, then run
    document.addEventListener('DOMContentLoaded', () => {
        // A small delay ensures app.js has attached its listeners first
        setTimeout(init, 100);
    });

})();
