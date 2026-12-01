import { ouvrir , modale , fermer , annuler } from "./donnes_initial.js";
import { fermerModale , ouvrirModale } from "./plantes.js";

fermer.addEventListener("click", fermerModale);
annuler.addEventListener("click", fermerModale);
ouvrir.addEventListener("click",ouvrirModale)