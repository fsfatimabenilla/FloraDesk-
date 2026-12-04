import { ouvrir  , fermer , annuler  , formulaire ,listePlantes ,
    search , filtreCategorie , triPlante ,
    weatherForm , cityInput , mssgWeather
} from "./donnes_initial.js";
import { fermerModale , ouvrirModale , afficherPlantes ,addPlante ,
    updatePlante , deletModal , planteCopie   , filtrerPlantes
} from "./plantes.js";
import { recherchMeteo } from "./meteo.js";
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
   const plante = planteCopie.find(p => String(p.id) === String(id));
    if (plante) {
        deletModal(plante);
    }

});

search.addEventListener("input", () => {
    filtrerPlantes(search.value, filtreCategorie.value, triPlante.value);
});

filtreCategorie.addEventListener("change", () => {
    filtrerPlantes(search.value, filtreCategorie.value, triPlante.value);
});

triPlante.addEventListener("change", () => {
    filtrerPlantes(search.value, filtreCategorie.value, triPlante.value);
});

// btnChercher.addEventListener("click", async ()=>{
//   const res = await  getCityCoordinates("safi");
//   const resw = await getWeather(res.latitude , res.longitude);
//   console.log(resw);
//   console.log(res);
// })

weatherForm.addEventListener("submit", (e) =>{
    e.preventDefault();
    const ville = cityInput.value.trim();
    if(!ville){
        mssgWeather.textContent = "Veuillez saisir une ville.";
        return;
    }
    recherchMeteo(ville);
})

afficherPlantes();

