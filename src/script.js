document.addEventListener('DOMContentLoaded', () => {
    const talksData = /* TALKS_DATA_PLACEHOLDER */;

    const scheduleContainer = document.getElementById('schedule');
    const searchInput = document.getElementById('searchInput');

    const renderTalks = (talks) => {
        scheduleContainer.innerHTML = '';
        if (talks.length === 0) {
            scheduleContainer.innerHTML = '<p style="text-align: center;">No talks match your search.</p>';
            return;
        }

        talks.forEach(talk => {
            const isBreak = talk.categories.includes('Break');
            const talkElement = document.createElement('div');
            talkElement.classList.add('talk');
            if (isBreak) {
                talkElement.classList.add('break');
            }

            let speakersHTML = '';
            if (talk.speakers && talk.speakers.length > 0) {
                speakersHTML = `<p class="talk-speakers">${talk.speakers.join(', ')}</p>`;
            }

            let categoriesHTML = '';
            if (talk.categories && talk.categories.length > 0) {
                categoriesHTML = `
                    <div class="talk-categories">
                        ${talk.categories.map(cat => `<span class="talk-category">${cat}</span>`).join('')}
                    </div>
                `;
            }
            
            talkElement.innerHTML = `
                <div class="talk-time">${talk.time}</div>
                <h2 class="talk-title">${talk.title}</h2>
                ${speakersHTML}
                <p>${talk.description}</p>
                ${categoriesHTML}
            `;

            scheduleContainer.appendChild(talkElement);
        });
    };

    const filterTalks = () => {
        const searchTerm = searchInput.value.toLowerCase().trim();
        if (!searchTerm) {
            renderTalks(talksData);
            return;
        }

        const filteredTalks = talksData.filter(talk => {
            if (talk.categories.includes('Break')) return true;
            return talk.categories.some(category => 
                category.toLowerCase().includes(searchTerm)
            );
        });
        renderTalks(filteredTalks);
    };

    searchInput.addEventListener('input', filterTalks);

    // Initial render
    renderTalks(talksData);
});
