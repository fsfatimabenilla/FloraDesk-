export async function getPlantes() {
    try{
        const respone = await fetch("./data/plantes.json");
        if(!respone.ok){
            throw new Error(`Erreur HTTP : ${respone.status}`);
        }
        const data = await respone.json();
        
        return data.plants;

    }catch(e){
        console.log("Erreur :", e.message);
        return [];
    }
   
}



