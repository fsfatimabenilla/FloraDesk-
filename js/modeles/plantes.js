import { modale , listePlantes , nom , img, formulaire , cat , prix , qte ,
   message ,messageSuc , mssgPriceError, mssgQteError , titleModal,btnValide,
   mssgErr , pagination ,
   nomSci , expo , arrosage   
 } from "./donnes_initial.js";
 import { KPIs } from "./KPIs.js";
import { getPlantes } from "../api/chPlantes.js";
import { getPlantesPage, afficherPagination, initPagination , searchPlantes , trierPlante
} from "./search&filtrage.js";

export let plantes = [];
export let planteCopie = [];
let planteModifier = null ;

let charge = false ;

export function ouvrirModale(){
    modale.classList.remove("hidden");
    modale.classList.add("flex");

}
export function fermerModale() {
    modale.classList.add("hidden");
    modale.classList.remove("flex");
    message.textContent = "";
    mssgPriceError.textContent = "";
    mssgQteError.textContent = "";
    mssgErr.textContent = "";

    titleModal.textContent = "Ajouter une plante";
    btnValide.textContent = "Ajouter";

    planteModifier = null;
    formulaire.reset();
}


export async function afficherPlantes() {
    if(!charge){
        plantes = await getPlantes();
        planteCopie =  [...plantes];
        charge = true;
    }

    listePlantes.innerHTML = "";
    if (planteCopie.length === 0) {
    listePlantes.innerHTML = `
        <p class="text-center text-[#991B1B] py-8">
            Aucune plante trouvée !
        </p>
    `;

    pagination.innerHTML = "";
    KPIs(planteCopie);
    return;
}

    getPlantesPage(planteCopie).forEach(plante => {

        listePlantes.innerHTML += 
`
<div class="bg-[#FFFDF7] rounded-2xl border border-[#D9D2BE] overflow-hidden">

    <div class="relative bg-[#EDE7D3]">
        <img src="${plante.image}" alt="${plante.name}"
             class="w-full h-52 object-cover">

        ${plante.quantity <= 5 ? `
            <span class="absolute top-2 right-2 bg-[#E05252] text-white text-xs font-semibold px-3 py-1 rounded-full">
                Stock critique
            </span>
        ` : ""}
    </div>

    <div class="p-5">

        <div class="flex justify-between items-start gap-2">
            <div>
                <h3 class="text-xl font-bold text-[#2F4F3A]">
                    ${plante.name}
                </h3>
                <p class="text-sm italic text-[#6B6550] mt-1">
                    ${plante.scientificName || "—"}
                </p>
            </div>

            <span class="bg-[#DCE6D2] text-[#2F4F3A] text-xs px-3 py-1 rounded-full whitespace-nowrap">
                ${plante.category}
            </span>
        </div>

        <div class="grid grid-cols-2 gap-3 mt-4 text-sm">
            <div>
                <p class="text-xs text-[#6B6550]">Exposition</p>
                <p class="font-semibold text-[#2F4F3A]">${plante.exposition || "—"}</p>
            </div>
            <div>
                <p class="text-xs text-[#6B6550]">Arrosage</p>
                <p class="font-semibold text-[#2F4F3A]">${plante.watering || "—"}</p>
            </div>
        </div>

        <div class="flex justify-between items-center mt-4 pt-4 border-t border-[#E6DFCB]">
            <p class="text-lg font-bold text-[#B5683F]">
                ${plante.price} DH
            </p>
            <p class="text-sm text-[#6B6550]">
                Stock : ${plante.quantity} unités
            </p>
        </div>

        <p class="${plante.quantity > 0 ? 'text-[#4F7A52]' : 'text-red-600'} text-sm mt-2">
            ${plante.quantity > 0 ? "Disponible" : "Indisponible"}
        </p>

        <div class="mt-5 flex items-center gap-2 border-t border-[#E6DFCB] pt-4">

            <button type="button" data-id="${plante.id}"
                class="btn-modifier flex-1 rounded-xl border border-[#D9D2BE] bg-[#FFFDF7] px-3 py-2 text-xs font-semibold text-[#2F4F3A] hover:bg-[#EDE7D3]">
                Modifier
            </button>

            <button type="button" data-id="${plante.id}"
                class="btn-supprimer rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100">
                Supprimer
            </button>

        </div>

    </div>
</div>
`;

    });
    afficherPagination(planteCopie.length, afficherPlantes);
    KPIs(planteCopie);
}


export function addPlante(add) {
    add.preventDefault();

    const regexNom = /^[A-Za-zÀ-ÿ\s]+$/;

if (!regexNom.test(nom.value.trim())) {
    mssgErr.textContent = "Le nom doit contenir uniquement des lettres !";
    return;
}


    if (
        nom.value.trim() === "" ||
        cat.value === "" ||
        prix.value === "" ||
        qte.value === "" ||
        nomSci.value === "" ||
        expo.value === "" ||
        arrosage.value === ""
    ) {
        message.textContent = "Remplir tous les champs !";
        return;
    }

    const regex = /^\d+(\.\d+)?$/;
    if (!regex.test(prix.value)) {
        mssgPriceError.textContent = "Le prix doit être positif";
        return;
    }
    if (!regex.test(qte.value)) {
        mssgQteError.textContent = "La quantité doit être positive";
        return;
    }

    // MODIFICATION
    if (planteModifier !== null) {
        const plante = planteCopie.find(
            p => String(p.id) === String(planteModifier)
        );

        if (!plante) return;

        plante.name = nom.value.trim();
        plante.scientificName = nomSci.value.trim();   
        plante.category = cat.value;
        plante.exposition = expo.value;                
        plante.watering = arrosage.value;             
        plante.price = Number(prix.value);
        plante.quantity = Number(qte.value);

        if (img.files.length > 0) {
            plante.image = URL.createObjectURL(img.files[0]);
        }

        planteModifier = null;

        formulaire.reset();
        fermerModale();

        afficherPlantes();

        messageSuc.textContent = "Modification avec succès !";
        messageSuc.className = "text-sm font-semibold text-[#166534]";

        setTimeout(() => {
            messageSuc.textContent = "";
        }, 3000);

        return;
    }

    // AJOUT
    if (img.files.length === 0) {
        message.textContent = "Choisir une image !";
        return;
    }

    const pic = img.files[0];

    const nvPlante = {
        id: Date.now(),
        name: nom.value.trim(),
        scientificName: nomSci.value.trim(),   
        category: cat.value,
        exposition: expo.value,                
        watering: arrosage.value,              
        price: Number(prix.value),
        quantity: Number(qte.value),
        image: URL.createObjectURL(pic)
    };

    planteCopie.unshift(nvPlante);
    initPagination();
    formulaire.reset();
    fermerModale();
    afficherPlantes();

    messageSuc.textContent = "Plante ajoutée avec succès !";
    messageSuc.className = "text-sm font-semibold text-[#2F4F3A]";

    setTimeout(() => {
        messageSuc.textContent = "";
    }, 3000);
}

export function updatePlante(id) {
    const plante = planteCopie.find(p => String(p.id) === String(id));
    if (!plante) return;

    planteModifier = plante.id;

    nom.value = plante.name;
    nomSci.value = plante.scientificName || "";    
    cat.value = plante.category;
    expo.value = plante.exposition || "";          
    arrosage.value = plante.watering || "";        
    prix.value = plante.price;
    qte.value = plante.quantity;

    titleModal.textContent = "Modifier une plante";
    btnValide.textContent = "Modifier";

    ouvrirModale();
}

export function deletModal(plante) {

    const modal = document.createElement("div");
    modal.className = "fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4";

    const contenu = document.createElement("div");
    contenu.className = "w-full max-w-md space-y-4 rounded-2xl border border-[#D9D2BE] bg-[#F5F1E6] p-6";

    const title = document.createElement("h2");
    title.className = "text-xl font-bold text-[#2F4F3A]";
    title.textContent = "Supprimer cette plante";

    const messageModal = document.createElement("p");
    messageModal.className = "text-sm text-[#6B6550]";
    messageModal.textContent = `Voulez-vous vraiment supprimer ${plante.name} ?`;

    const cntBtn = document.createElement("div");
    cntBtn.className = "flex justify-end gap-2";

    const annuleBtn = document.createElement("button");
    annuleBtn.className = "rounded-xl border border-[#D9D2BE] px-4 py-2 text-[#2F4F3A] hover:bg-[#EDE7D3]";
    annuleBtn.textContent = "Annuler";
    annuleBtn.type = "button";

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "rounded-xl bg-red-600 px-4 py-2 text-white hover:bg-red-700";
    deleteBtn.textContent = "Supprimer";
    deleteBtn.type = "button";

    cntBtn.append(annuleBtn, deleteBtn);
    contenu.append(title, messageModal, cntBtn);
    modal.append(contenu);

    document.body.append(modal);

    annuleBtn.addEventListener("click", () => {
        modal.remove();
    });
     
    deleteBtn.addEventListener("click", () => {

        planteCopie = planteCopie.filter(
            p => p.id !== plante.id
        );

        modal.remove();

        afficherPlantes();

        messageSuc.textContent = "Plante supprimée avec succès !";
        messageSuc.className = "text-sm font-semibold text-[#991B1B]";

        setTimeout(() => {
            messageSuc.textContent = "";
        }, 3000);
    });
}

export function recherch(value) {
    planteCopie = searchPlantes(plantes, value);
    initPagination();
    afficherPlantes();
}

export function filtrerPlantes(nom, categorie, choix) {
    const resultat = plantes.filter(p => {
const rechercheNom =
    p.name.toLowerCase().includes(nom.toLowerCase()) ||
    (p.scientificName || "").toLowerCase().includes(nom.toLowerCase());
        const rechercheCategorie = categorie === "" || p.category.toLowerCase() === categorie.toLowerCase();
        return rechercheNom && rechercheCategorie;
    });

    planteCopie = trierPlante(resultat, choix);

    initPagination();
    afficherPlantes();
}