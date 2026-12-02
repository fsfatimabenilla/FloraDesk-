import { ouvrir  , fermer , annuler  , formulaire ,listePlantes ,
    search , filtreCategorie
} from "./donnes_initial.js";
import { fermerModale , ouvrirModale , afficherPlantes ,addPlante ,
    updatePlante , deletModal , planteCopie , recherch  , filtrerPlantes
} from "./plantes.js";
// import { getPlantes } from "../api/chPlantes.js";

fermer.addEventListener("click", fermerModale);
annuler.addEventListener("click", fermerModale);
ouvrir.addEventListener("click",ouvrirModale)

formulaire.addEventListener("submit",addPlante);

listePlantes.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-modifier");
    if (!btn) return;
    const id = btn.dataset.id;
    updatePlante(id);

});

listePlantes.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-supprimer");
    if (!btn) return;
    const id = btn.dataset.id;
    const plante = planteCopie.find(p => p.id === id);
    if (plante) {
        deletModal(plante);
    }

});

search.addEventListener("input", () => {
    filtrerPlantes(search.value, filtreCategorie.value);
});

filtreCategorie.addEventListener("change", () => {
    filtrerPlantes(search.value, filtreCategorie.value);
});

afficherPlantes();

