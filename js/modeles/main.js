import { ouvrir  , fermer , annuler  , formulaire} from "./donnes_initial.js";
import { fermerModale , ouvrirModale , afficherPlantes ,addPlante } from "./plantes.js";
// import { getPlantes } from "../api/chPlantes.js";

fermer.addEventListener("click", fermerModale);
annuler.addEventListener("click", fermerModale);
ouvrir.addEventListener("click",ouvrirModale)

formulaire.addEventListener("submit",addPlante);
afficherPlantes();