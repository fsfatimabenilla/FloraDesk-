import { ouvrir  , fermer , annuler  , formulaire ,listePlantes ,
    search
} from "./donnes_initial.js";
import { fermerModale , ouvrirModale , afficherPlantes ,addPlante ,
    updatePlante , deletModal , planteCopie , recherch 
} from "./plantes.js";
import { initPagination, searchPlantes } from "./search&filtrage.js";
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

search.addEventListener("input",  () =>{
    recherch(search.value);
});

afficherPlantes();

