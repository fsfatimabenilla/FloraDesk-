import { ouvrir , modale , fermer , annuler } from "./donnes_initial.js";

export function ouvrirModale(){
    modale.classList.remove("hidden");
    modale.classList.add("flex");
}


export function fermerModale() {
  modale.classList.add("hidden");
  modale.classList.remove("flex");
}
