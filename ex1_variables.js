function infosEtudiant(nom, note) {
    if (note < 10) {
        return nom + " : " + note + "/20 → Ajourné";
    } else if (note >= 20) {
        return "→ PasPossible";
    } else {
        return nom + " : " + note + "/20 → Admis";
    }
}

console.log(infosEtudiant("Achraf", 24));
