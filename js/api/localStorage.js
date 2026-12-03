export function sauvgarderMeteo(city , weather){
    const donnes = {
        ville : city ,
        meteo : weather   
    }
    localStorage.setItem("meteo", JSON.stringify(donnes));
}

export function recupereMeteo(){
    const donnes = localStorage.getItem("meteo");
    return donnes ? JSON.parse(donnes) : null;
}


