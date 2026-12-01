import { modale , listePlantes } from "./donnes_initial.js";
import { getPlantes } from "../api/chPlantes.js";

export function ouvrirModale(){
    modale.classList.remove("hidden");
    modale.classList.add("flex");
}
export function fermerModale() {
  modale.classList.add("hidden");
  modale.classList.remove("flex");
}

export async function afficherPlantes() {
    const plantes = await getPlantes();
    console.log(plantes);

    listePlantes.innerHTML = "";

    plantes.slice(0, 20).forEach(plante => {

        listePlantes.innerHTML += `
            <div class="bg-white rounded-2xl shadow-sm border border-stone-100">

                <img src="${plante.image}" alt="${plante.name}"
                     class="w-full h-52 object-contain">

                <div class="p-5">

                    <div class="flex justify-between items-center gap-2">
                        <h3 class="text-xl font-bold text-green-900">
                            ${plante.name}
                        </h3>

                        <span class="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full">
                            ${plante.category}
                        </span>
                    </div>

                    <p class="text-stone-500 mt-3">
                        Prix : ${plante.price} DH
                    </p>

                    <p class="text-stone-500 mt-1">
                        Stock : ${plante.quantity} unités
                    </p>

                    <p class="text-green-600 text-sm mt-2">
                        ${plante.quantity > 0 ? "✓ Disponible" : "Indisponible"}
                    </p>

                </div>
            </div>
        `;
    });
}
