// js/app.js - Logique principale de l'application
import { versetsData, prieresData } from "./data.js";
import { chargerNotes, sauvegarderNote, supprimerNote } from "./storage.js";
import { rendreVersetJour, rendreVersets, rendrePrieres, rendreNotes } from "./ui-renderer.js";

const sections = ["accueil", "versets", "prieres", "notes", "partage"];

function afficherSection(nom) {
  sections.forEach(s => {
    const sec = document.getElementById(`section-${s}`);
    const btn = document.getElementById(`nav-${s}`);
    if (sec) sec.classList.toggle("active", s === nom);
    if (btn) btn.classList.toggle("active", s === nom);
  });
}

function filtrerVersets() {
  const recherche = document.getElementById("input-recherche").value.toLowerCase().trim();
  const theme = document.getElementById("select-filtre-theme").value;
  let resultat = versetsData;
  if (theme) resultat = resultat.filter(v => v.theme === theme);
  if (recherche) {
    resultat = resultat.filter(v =>
      v.reference.toLowerCase().includes(recherche) ||
      v.texte.toLowerCase().includes(recherche) ||
      v.theme.toLowerCase().includes(recherche)
    );
  }
  rendreVersets(resultat);
}

function ajouterNote() {
  const titre = document.getElementById("input-note-titre").value.trim();
  const contenu = document.getElementById("textarea-note-contenu").value.trim();
  const msg = document.getElementById("msg-statut");
  if (!titre || !contenu) {
    msg.textContent = "Veuillez remplir le nom et la requête de prière.";
    return;
  }
  const note = { id: Date.now(), titre, contenu, date: new Date().toLocaleDateString("fr-FR") };
  if (sauvegarderNote(note)) {
    document.getElementById("input-note-titre").value = "";
    document.getElementById("textarea-note-contenu").value = "";
    msg.textContent = "Note enregistrée hors-ligne avec succès.";
    rendreNotes(chargerNotes());
  } else {
    msg.textContent = "Erreur : impossible d'enregistrer la note sur cet appareil.";
  }
}

function supprimerNoteParId(id) {
  if (supprimerNote(id)) {
    rendreNotes(chargerNotes());
    document.getElementById("msg-statut").textContent = "Note supprimée.";
  }
}

function copierWhatsApp() {
  const jour = new Date().getDate();
  const v = versetsData[jour % versetsData.length];
  const texte = `🙏 *Secours Espoir RDC* 🙏\n\n📖 *Verset du jour :* ${v.reference}\n« ${v.texte} »\n\n✨ Que la paix et la justice de Dieu te gardent aujourd'hui à Kinshasa. Partageons l'espérance !`;
  const msg = document.getElementById("msg-statut");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(texte).then(() => {
      msg.textContent = "Message WhatsApp copié ! Collez-le dans votre groupe.";
    }).catch(() => {
      msg.textContent = "Copie impossible. Sélectionnez le texte manuellement.";
    });
  } else {
    msg.textContent = "Copie automatique non supportée sur cet appareil.";
  }
}

function initialiser() {
  document.getElementById("nav-accueil").addEventListener("click", () => afficherSection("accueil"));
  document.getElementById("nav-versets").addEventListener("click", () => afficherSection("versets"));
  document.getElementById("nav-prieres").addEventListener("click", () => afficherSection("prieres"));
  document.getElementById("nav-notes").addEventListener("click", () => afficherSection("notes"));
  document.getElementById("nav-partage").addEventListener("click", () => afficherSection("partage"));

  document.getElementById("input-recherche").addEventListener("input", filtrerVersets);
  document.getElementById("select-filtre-theme").addEventListener("change", filtrerVersets);
  document.getElementById("btn-sauvegarder-note").addEventListener("click", ajouterNote);
  document.getElementById("btn-copier-whatsapp").addEventListener("click", copierWhatsApp);
  document.getElementById("container-notes").addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-supprimer")) {
      supprimerNoteParId(Number(e.target.dataset.id));
    }
  });

  rendreVersetJour();
  rendreVersets(versetsData);
  rendrePrieres();
  rendreNotes(chargerNotes());
}

document.addEventListener("DOMContentLoaded", initialiser);
