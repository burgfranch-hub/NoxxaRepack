// =========================
// AMBIL DATA JSON
// =========================

async function getGames() {
    const response = await fetch("./data/game.json");
    const games = await response.json();
    return games;
}

// =========================
// INDEX.HTML
// =========================

async function loadGames() {

    const container = document.getElementById("gamesContainer");

    if (!container) return;

    const games = await getGames();

const params =
    new URLSearchParams(
        window.location.search
    );

const genre =
    params.get("genre");

    const featuredContainer =
    document.getElementById("featuredGames");

if (featuredContainer) {

    const featuredGames =
        games.filter(game => game.featured);

    featuredContainer.innerHTML = "";

    featuredGames.forEach(game => {

        featuredContainer.innerHTML += `
            <div class="featured-item">

                <img src="${game.cover}" alt="${game.title}">

                <div class="featured-overlay">

                    <h2>${game.title}</h2>

                    <p>${game.genre} • ${game.size}</p>

                    <a
                        href="game.html?id=${game.id}"
                        class="featured-btn"
                    >
                        Lihat Detail
                    </a>

                </div>

            </div>
        `;

    });

}

   const searchInput =
    document.getElementById("searchInput");

if(searchInput){

    searchInput.addEventListener(
    "input",
    function(){

        const keyword =
            this.value.toLowerCase();

        const suggestions =
            document.getElementById(
                "searchSuggestions"
            );

        const filtered =
            filteredGames.filter(
                game =>
                game.title
                .toLowerCase()
                .includes(keyword)
            );

        suggestions.innerHTML = "";

        if(keyword.length > 0){

            suggestions.style.display =
                "block";

            filtered
                .slice(0,5)
                .forEach(game => {

                suggestions.innerHTML += `
                    <div
                        class="suggestion-item"
                        onclick="
                            location.href=
                            'game.html?id=${game.id}'
                        "
                    >
                        ${game.title}
                    </div>
                `;

            });

        }else{

            suggestions.style.display =
                "none";

        }

        renderGames(filtered);

    }
);

}


   let filteredGames = games;

if (genre) {

    filteredGames =
        games.filter(
            game =>
            game.genre === genre
        );

}


    container.innerHTML = "";

    
    renderGames(filteredGames);

        


        container.innerHTML += `
            <div class="game-card">

                <img src="${game.cover}" alt="${game.title}">

                <div class="game-content">

                    <h3 class="game-title">${game.title}</h3>

                    <div class="game-meta">
                        <span>${game.genre}</span>
                        <span>${game.size}</span>
                    </div>

                    <a href="game.html?id=${game.id}" class="game-btn">
                        Detail Game
                    </a>

                </div>

            </div>
        `;

    };



// =========================
// GAME.HTML
// =========================

async function loadGameDetail() {

    const title = document.getElementById("gameTitle");

    if (!title) return;

    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));

    const games = await getGames();

    const game = games.find(item => item.id === id);

    if (!game) {
        title.textContent = "Game Tidak Ditemukan";
        return;
    }

    document.getElementById("gameTitle").textContent =
        game.title;

    document.getElementById("gameGenre").textContent =
        game.genre;

    document.getElementById("gameVersion").textContent =
        game.version;

    document.getElementById("gameSize").textContent =
        game.size;

    document.getElementById("gameDownloads").textContent =
        game.downloads;

    document.getElementById("gameDescription").textContent =
        game.description;

    document.getElementById("gameCover").src =
        game.cover;

    const screenshotsContainer =
    document.getElementById("screenshotsContainer");

if (
    screenshotsContainer &&
    game.screenshots &&
    game.screenshots.length
) {

    screenshotsContainer.innerHTML =
        game.screenshots.map(image => `
            <img src="${image}" alt="Screenshot">
        `).join("");

}


    document.getElementById("downloadBtn").href =
        `download.html?id=${game.id}`;
}

// =========================
// DOWNLOAD.HTML
// =========================

async function loadDownloadPage() {

    const title =
        document.getElementById("downloadTitle");

    if (!title) return;

    const params =
        new URLSearchParams(window.location.search);

    const id =
        Number(params.get("id"));

    const games =
        await getGames();

    const game =
        games.find(item => item.id === id);

    if (!game) return;

    document.getElementById("downloadTitle").textContent =
        game.title;

    document.getElementById("downloadCover").src =
        game.cover;

    document.getElementById("downloadSize").textContent =
        "Ukuran: " + game.size;

    const button =
        document.getElementById("downloadLink");

    const countdown =
        document.getElementById("countdown");

    let time = 10;

    const timer = setInterval(() => {

        countdown.textContent = time;

        time--;

        if (time < 0) {

            clearInterval(timer);

            countdown.textContent = "Siap!";

            button.classList.remove("disabled");

            button.textContent =
                "Download Sekarang";

            button.href =
                game.download;
        }

    }, 1000);

}

// =========================
// SEARCH
// =========================

async function setupSearch() {

    const input =
        document.getElementById("searchInput");

    if (!input) return;

    input.addEventListener("input", async () => {

        const keyword =
            input.value.toLowerCase();
        
        const games =
            await getGames();

        const container =
            document.getElementById("gamesContainer");

        const filtered =
            games.filter(game =>
                game.title
                    .toLowerCase()
                    .includes(keyword)
            );

        container.innerHTML = "";

        filtered.forEach(game => {

            container.innerHTML += `
                <div class="game-card">

                    <img src="${game.cover}" alt="${game.title}">

                    <div class="game-content">

                        <h3 class="game-title">
                            ${game.title}
                        </h3>

                        <div class="game-meta">
                            <span>${game.genre}</span>
                            <span>${game.size}</span>
                        </div>

                        <a href="game.html?id=${game.id}" class="game-btn">
                            Detail Game
                        </a>

                    </div>

                </div>
            `;

        });

    });

}

async function loadCategories() {

    const container =
        document.getElementById(
            "categoriesContainer"
        );

    if (!container) return;

    const games =
        await getGames();

    const categories =
        [...new Set(
            games.map(
                game => game.genre
            )
        )];

    container.innerHTML = "";

    categories.forEach(category => {

        container.innerHTML += `
            <a
                href="games.html?genre=${category}"
                class="category-card"
            >
                ${category}
            </a>
        `;

    });

}

function renderGames(games){

    const container =
        document.getElementById(
            "gamesContainer"
        );

    if(!container) return;

    container.innerHTML = "";

    games.forEach(game => {

        container.innerHTML += `
            <div class="game-card">

                <img
                    src="${game.cover}"
                    alt="${game.title}"
                >

                <div class="game-content">

                    <h3 class="game-title">
                        ${game.title}
                    </h3>

                    <div class="game-meta">

                        <span>
                            ${game.genre}
                        </span>

                        <span>
                            ${game.size}
                        </span>

                    </div>

                    <a
                        href="game.html?id=${game.id}"
                        class="game-btn"
                    >
                        Detail Game
                    </a>

                </div>

            </div>
        `;

    });

}

function setupRequestForm(){

    const form =
        document.getElementById(
            "requestForm"
        );

    if(!form) return;

    form.addEventListener(
        "submit",
        function(e){

            e.preventDefault();

            document.getElementById(
                "requestSuccess"
            ).style.display =
                "block";

            form.reset();

        }
    );

}

function setupTheme(){

    const button =
        document.getElementById(
            "themeToggle"
        );

    if(!button) return;

    if(
        localStorage.getItem(
            "theme"
        ) === "dark"
    ){

        document.body.classList.add(
            "dark"
        );

        button.textContent = "☀️";

    }

    button.addEventListener(
        "click",
        () => {

            document.body.classList.toggle(
                "dark"
            );

            const dark =
                document.body.classList.contains(
                    "dark"
                );

            localStorage.setItem(
                "theme",
                dark ? "dark" : "light"
            );

            button.textContent =
                dark ? "☀️" : "🌙";

        }
    );

}

// =========================
// START
// =========================

loadGames();
loadGameDetail();
loadDownloadPage();
loadCategories();
setupRequestForm();
setupTheme();