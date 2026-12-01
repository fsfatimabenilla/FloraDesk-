// export function calculerKPIs() {

//     const totalPlantes = plantes.length;

//     const totalCategories = new Set(
//         plantes.map(plante => plante.category)
//     ).size;

//     const totalStock = plantes.reduce(
//         (total, plante) => total + Number(plante.quantity),
//         0
//     );

//     document.querySelector("#total-plantes").textContent = totalPlantes;

//     document.querySelector("#total-categories").textContent = totalCategories;

//     document.querySelector("#total-stock").textContent = totalStock;
// }


export function calculerKPIs() {

    // Nombre de références en stock
    const references = plantes.filter(
        plante => plante.quantity > 0
    ).length;

    // Quantité globale
    const quantite = plantes.reduce(
        (total, plante) => total + Number(plante.quantity),
        0
    );

    // Valeur financière totale
    const valeur = plantes.reduce(
        (total, plante) =>
            total + (Number(plante.price) * Number(plante.quantity)),
        0
    );

    document.querySelector("#references").textContent = references;

    document.querySelector("#quantite-globale").textContent = quantite;

    document.querySelector("#valeur-stock").textContent =
        valeur.toLocaleString("fr-FR") + " DH";
}