const SHOW_URL = "https://open.spotify.com/show/6X5imyRjQlgQ1US1ek4V8I";
function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function prettyDate(value) {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "" : new Intl.DateTimeFormat("de-DE", {day:"2-digit",month:"long",year:"numeric"}).format(d);
}
async function loadEpisodes() {
  const status = document.getElementById("episode-status");
  const list = document.getElementById("episode-list");
  if (!status || !list) return;
  try {
    const response = await fetch(new URL("episodes.json", document.baseURI), {cache:"no-store"});
    if (!response.ok) throw new Error("episodes.json not found");
    const data = await response.json();
    const episodes = Array.isArray(data.episodes) ? data.episodes : [];
    if (!episodes.length) {
      status.textContent = "Die Episodenliste ist noch nicht eingerichtet. Alle Folgen findest du direkt auf Spotify.";
      return;
    }
    list.innerHTML = episodes.slice(0, 9).map(ep => {
      const description = String(ep.description || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 190);
      const image = ep.image || "assets/episode-placeholder.svg";
      return `<article class="episode-card">
        <img src="${escapeHTML(image)}" alt="" loading="lazy" onerror="this.src='assets/episode-placeholder.svg'">
        <div class="episode-content">
          <div class="episode-date">${escapeHTML(prettyDate(ep.published))}</div>
          <h3>${escapeHTML(ep.title || "Podcast-Episode")}</h3>
          <p>${escapeHTML(description)}${description.length >= 190 ? " …" : ""}</p>
          <a class="episode-play" href="${escapeHTML(ep.url || SHOW_URL)}" target="_blank" rel="noopener">Auf Spotify anhören ↗</a>
        </div></article>`;
    }).join("");
    status.textContent = `Die neuesten ${Math.min(episodes.length, 9)} Episoden.`;
  } catch {
    status.textContent = "Die Episodenliste ist noch nicht eingerichtet. Alle Folgen findest du direkt auf Spotify.";
  }
}
document.addEventListener("DOMContentLoaded", loadEpisodes);
