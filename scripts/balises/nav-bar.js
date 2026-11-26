class NavBar extends HTMLElement {

    connectedCallback() {
        const page = window.location.pathname.split("/").pop() || "index.html";

        // Si la page est dans /projets/, on remonte d'un niveau
        const base = window.location.pathname.includes("/projets/") ? "../" : "";

        this.innerHTML = `
            <nav class="navbar">
                <a href="${base}index.html" class="logo">
                    <img src="${base}assets/global/logoSitePortfolio.png" alt="Logo Em" class="logo-img" />
                </a>
                <div class="nav-links">
                    <a href="${base}index.html" class="nav-btn ${page === "index.html" ? "active" : ""}">Portfolio</a>
                    <a href="${base}apropos.html" class="nav-btn ${page === "apropos.html" ? "active" : ""}">À propos</a>
                    <a href="${base}index.html#contact" class="nav-btn">Contact</a>
                </div>
            </nav>
        `;
    }
}

customElements.define("nav-bar", NavBar);