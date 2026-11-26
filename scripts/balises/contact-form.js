/** <contact-form> : formulaire de contact (envoi via Formspree) */
class ContactForm extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
  <section class="contact" id="contact">
    <h2 class="section-title">Me contacter</h2>
    <form class="contact-form" action="https://formspree.io/f/mlgpdlwy" method="POST">
      <div class="form-row">
        <div class="form-group">
          <label for="cf-nom">Votre nom prénom</label>
          <input type="text" id="cf-nom" name="nom" required/>
        </div>
        <div class="form-group">
          <label for="cf-email">Votre adresse email</label>
          <input type="email" id="cf-email" name="email" required/>
        </div>
      </div>
      <div class="form-group full">
        <label for="cf-sujet">Sujet de l'email</label>
        <input type="text" id="cf-sujet" name="_subject" required/>
      </div>
      <div class="form-group full">
        <label for="cf-message">Votre message</label>
        <textarea id="cf-message" name="message" rows="6" required></textarea>
      </div>
      <div style="text-align:right">
        <button type="submit" class="btn-primary">Envoyer</button>
      </div>
    </form>
  </section>
`;
  }
}

customElements.define("contact-form", ContactForm);