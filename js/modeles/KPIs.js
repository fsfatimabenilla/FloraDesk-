import { reference, qteGlobal , valeurFinance ,} from "./donnes_initial.js";
import { plantes , planteCopie } from "./plantes.js";

export function KPIs(){
    const references = planteCopie.filter(plante => plante.quantity > 0).length;
    
    const quantite = planteCopie.reduce(
        (total,plante) => total +  plante.quantity , 0
)

const valeurFinanciale = planteCopie.reduce(
    (total,plante) => total + (plante.price) * (plante.quantity),0
)
const formattedMAD = new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
  }).format(valeurFinanciale);

    reference.textContent = references;
    qteGlobal.textContent = quantite ;
    valeurFinance.textContent = 
    formattedMAD 
    
}
