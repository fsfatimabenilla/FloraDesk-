
export async function getPlantes() {
    try{
        const respone = await fetch("./data/plantes.json");
        if(!respone.ok){
            throw new Error('Erreur');
        }
        const data = await respone.json();
        
        return data.plants;

    }catch(e){
        console.log(e);
        return[];
    }
   
}