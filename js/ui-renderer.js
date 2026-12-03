// js/ui-renderer.js - Rendu des composants UI
import { versetsData, prieresData } from "./data.js";

export function rendreVersetJour() {
  const container = document.getElementById("container-verset-jour");
  if (!container) return;
  const jour = new Date().getDate();
  const v = versetsData[jour % versetsData.length];
  container.innerHTML = `
    <div class="card-verset">
      <h3>${v.reference}</h3>
      <p>« ${v.texte} »</p>
      <span class="meta">Thématique : ${v.theme}</span>
    </div>
  `;
}

export function rendreVersets(liste) {
  const container = document.getElementById("container-versets");
  if (!container) return;
  if (liste.length === 0) {
    container.innerHTML = `<p class="meta">Aucun verset ne correspond à votre recherche.</p>`;
    return;
  }
  container.innerHTML = liste.map(v => `
    <div class="card-verset">
      <h3>${v.reference}</h3>
      <p>« ${v.texte} »</p>
      <span class="meta">Thématique : ${v.theme}</span>
    </div>
  `).join("");
}

export function rendrePrieres() {
  const container = document.getElementById("container-prieres");
  if (!container) return;
  container.innerHTML = prieresData.map(p => `
    <div class="card-priere">
      <h3>${p.titre}</h3>
      <p>${p.texte}</p>
    </div>
  `).join("");
}

export function rendreNotes(notes) {
  const container = document.getElementById("container-notes");
  if (!container) return;
  if (notes.length === 0) {
    container.innerHTML = `<p class="meta">Aucune note enregistrée pour le moment.</p>`;
    return;
  }
  container.innerHTML = notes.map(n => `
    <div class="card-note">
      <h3>${n.titre}</h3>
      <p>${n.contenu}</p>
      <span class="meta">${n.date}</span>
      <button class="btn-supprimer" data-id="${n.id}">Supprimer</button>
    </div>
  `).join("");
}
