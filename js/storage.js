// js/storage.js - Gestion du localStorage et persistance hors-ligne
export function chargerNotes() {
  try {
    const data = localStorage.getItem("secours_espoir_notes");
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Erreur chargement notes:", e);
    return [];
  }
}

export function sauvegarderNote(note) {
  try {
    const notes = chargerNotes();
    notes.unshift(note);
    localStorage.setItem("secours_espoir_notes", JSON.stringify(notes));
    return true;
  } catch (e) {
    console.error("Erreur sauvegarde note:", e);
    return false;
  }
}

export function supprimerNote(id) {
  try {
    let notes = chargerNotes();
    notes = notes.filter(n => n.id !== id);
    localStorage.setItem("secours_espoir_notes", JSON.stringify(notes));
    return true;
  } catch (e) {
    console.error("Erreur suppression note:", e);
    return false;
  }
}
