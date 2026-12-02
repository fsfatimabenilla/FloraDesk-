import { pagination , search } from "./donnes_initial.js";
import { planteCopie , plantes , afficherPlantes } from "./plantes.js";

let pageActuelle = 1;
const plantesParPage = 15;

export function getPlantesPage(liste) {
    const totalPages = Math.max(1, Math.ceil(liste.length / plantesParPage));

    if (pageActuelle > totalPages) {
        pageActuelle = totalPages;
    }
    const debut = (pageActuelle - 1) * plantesParPage;
    return liste.slice(debut, debut + plantesParPage);
}

export function afficherPagination(total, callback) {
    pagination.innerHTML = "";
    const totalPages = Math.ceil(total / plantesParPage);
    if (totalPages <= 1) return;


    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement("button");
        btn.textContent = i;
        btn.className = "px-3 py-2 rounded " +
            (i === pageActuelle ? "bg-green-600 text-white" : "bg-gray-200");

        btn.addEventListener("click", () => {
            pageActuelle = i;
            callback();
        });

        pagination.append(btn);
    }
}

export function initPagination() {
    pageActuelle = 1;
}

export function searchPlantes(plantes, value) {
    return plantes.filter(p => p.name.toLowerCase().includes(value.toLowerCase()));
}

export function filtrerParCategorie(plantes, categorie) {
    return plantes.filter(p =>p.category.toLowerCase() === categorie.toLowerCase());
}