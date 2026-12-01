import { modale , listePlantes , nom , img, formulaire , cat , prix , qte ,
   message ,messageSuc , mssgPriceError, mssgQteError
 } from "./donnes_initial.js";
 import { KPIs } from "./KPIs.js";
import { getPlantes } from "../api/chPlantes.js";
export let plantes = [];
let charge = false ;

export function ouvrirModale(){
    modale.classList.remove("hidden");
    modale.classList.add("flex");
}
export function fermerModale() {
  modale.classList.add("hidden");
  modale.classList.remove("flex");
  message.textContent = "";
  mssgPriceError.textContent ="";
  mssgQteError.textContent ="";
}



export async function afficherPlantes() {
    if(!charge){
        plantes = await getPlantes();
        charge = true;
    }

    listePlantes.innerHTML = "";

    plantes.slice(0, 20).forEach(plante => {

        listePlantes.innerHTML += `
            <div class="bg-white rounded-2xl shadow-sm border border-stone-100">

            <div class="relative">
                    <img src="${plante.image}" alt="${plante.name}"
                         class="w-full h-52 object-contain">

                    ${plante.quantity <= 5 ? `
                        <span class="absolute top-2 right-2 bg-red-500  px-3 py-1 rounded-full">
                            Stock critique
                        </span>
                    ` : ""}
                </div>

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
    KPIs();
}

export function addPlante(add) {
    const regex = /^\d+(\.\d+)?$/;
    if(!regex.test(prix.value)){
        mssgPriceError.textContent = "Le prix doit être positif";
        return;
    }
     if(!regex.test(qte.value)){
        mssgQteError.textContent = "La Quantité doit être positif";
        return ;
    }

    add.preventDefault();
    if(
        nom.value.trim() === "" ||
        cat.value === "" ||
        prix.value === "" ||
        qte.value === "" ||
        img.files.length  === 0
    ){
       message.textContent = "remplir tus les champs !";
        message.className = "text-sm font-semibold text-red-600";
        return; 
    }

    const pic = img.files[0];
    let image = "";

    if (pic) {
        image = URL.createObjectURL(pic);
    }

    const nvPlante = {
        id: Date.now(),
        name: nom.value.trim(),
        category: cat.value,
        price: Number(prix.value),
        quantity: Number(qte.value),
        image: image
    };
    console.log(nvPlante);
    plantes.unshift(nvPlante);
    KPIs();
    afficherPlantes();

    messageSuc.textContent = "Plante ajoutée avec succès !";
    messageSuc.className = "text-sm font-semibold text-green-700";
    formulaire.reset();

    setTimeout(() => {
        messageSuc.textContent = "";
    }, 3000);
    fermerModale();
}