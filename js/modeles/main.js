import { ouvrir , modale , fermer , annuler } from "./donnes_initial.js";
import { fermerModale , ouvrirModale , afficherPlantes } from "./plantes.js";
import { getPlantes } from "../api/chPlantes.js";

fermer.addEventListener("click", fermerModale);
annuler.addEventListener("click", fermerModale);
ouvrir.addEventListener("click",ouvrirModale)

getPlantes();
afficherPlantes();