  updateView()

function updateView() {
    app.innerHTML = /*HTML*/`
        <div class="header">
            <h1>🎬 FilmApp</h1>
            <input id="sok" type="text" placeholder="Søk etter film..." oninput="sokFilm()">
        </div>

        <div class="nav">
            <button onclick="visHjem()">🏠 Hjem</button>
            <button onclick="visSett()">✅ Sett</button>
            <button onclick="visVilSe()">🕐 Vil se</button>
            <button onclick="visFavoritter()">⭐ Favoritter</button>
        </div>

        <div class="seksjon">
            <h2>🔥 Trending filmer</h2>
            <div id="filmListe"></div>
        </div>

        <div id="filmDetaljer"></div>
    `
    visFilmer()
}
updateView()


