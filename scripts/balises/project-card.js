/** <project-card> : carte cliquable d'un projet (styles : components/project-card.css)
 *  Attributs : pageRef, imgRef, imgAlt, projectLabel */
class ProjectCard extends HTMLElement {
  get pageRef()      { return this.getAttribute("pageRef") ?? ""; }
  get imgRef()       { return this.getAttribute("imgRef") ?? ""; }
  get imgAlt()       { return this.getAttribute("imgAlt") ?? this.getAttribute("altImg") ?? ""; }
  get projectLabel() { return this.getAttribute("projectLabel") ?? ""; }

  connectedCallback() {
    // Une seule balise .projet-img : le CSS fixe déjà sa hauteur (200px)
    this.innerHTML = `
      <a href="${this.pageRef}" class="projet-card">
        <img class="projet-img" src="${this.imgRef}" alt="${this.imgAlt}"/>
        <p class="projet-label">${this.projectLabel}</p>
      </a>
    `;
  }
}

customElements.define("project-card", ProjectCard);