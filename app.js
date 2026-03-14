document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    const gridContainer = document.getElementById('anime-grid');
    
    // Show loading state
    gridContainer.innerHTML = `
        <div class="loading-container">
            <span class="loading-dots">Loading trending anime</span>
        </div>
    `;

    // GraphQL Query
    const query = `
        query {
            Page(page: 1, perPage: 24) {
                media(type: ANIME, sort: TRENDING_DESC) {
                    id
                    title {
                        romaji
                        english
                        native
                    }
                    coverImage {
                        extraLarge
                        large
                    }
                    averageScore
                    episodes
                    status
                }
            }
        }
    `;

    // Fetch from AniList API
    fetch("https://graphql.anilist.co", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
        body: JSON.stringify({ query })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to fetch from AniList");
        }
        return response.json();
    })
    .then(data => {
        const media = data.data.Page.media;
        renderAnimeCards(media);
    })
    .catch(error => {
        console.error("Error fetching trending anime:", error);
        gridContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #ef4444;">Failed to load anime. Please try again later.</p>`;
    });

    function renderAnimeCards(animeList) {
        gridContainer.innerHTML = '';
        
        animeList.forEach(anime => {
            const title = anime.title.english || anime.title.romaji || anime.title.native;
            const imageUrl = anime.coverImage.extraLarge || anime.coverImage.large;
            const score = anime.averageScore ? (anime.averageScore / 10).toFixed(1) : "N/A";
            const episodesHtml = anime.episodes 
                ? `<span class="meta-episodes">EP ${anime.episodes}</span>` 
                : '';
            const statusText = anime.status === "RELEASING" ? "Airing" : "Completed";

            const card = document.createElement('div');
            card.className = 'anime-card';
            card.innerHTML = `
                <img src="${imageUrl}" alt="${title}" loading="lazy" />
                
                <div class="card-overlay">
                    <div class="card-score">
                        <span class="score-text">
                            <i data-lucide="star" style="width: 14px; height: 14px; fill: #fbbf24; stroke: none;"></i>
                            ${score}
                        </span>
                    </div>

                    <div class="card-meta">
                        ${episodesHtml}
                        <span class="meta-status">${statusText}</span>
                    </div>
                    
                    <h3 class="anime-title" title="${title}">${title}</h3>
                </div>

                <div class="play-overlay">
                    <i data-lucide="play-circle" style="width: 48px; height: 48px; color: white; stroke-width: 1.5px;"></i>
                </div>
            `;
            gridContainer.appendChild(card);
        });

        // Re-initialize icons for newly added DOM elements
        lucide.createIcons();
    }
});
