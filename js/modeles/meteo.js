
import { getCityCoordinates, getWeather } from "../api/apiMeteo.js";

import {
    sauvgarderMeteo,
    recupereMeteo
} from "../api/localStorage.js";

import {
    mssgWeather,
    cityName,
    temperature,
    vente,
    precipitations,
    cityInput

} from "./donnes_initial.js";


export function afficheMeteo(ville, weather) {
    cityName.textContent = ville;
    temperature.textContent = weather.temperature_2m;
    vente.textContent = weather.wind_speed_10m;
    precipitations.textContent = weather.precipitation;

}


export async function recherchMeteo(ville) {

    try {
        const regexCity = /^[A-Za-zÀ-ÿ\s]+$/;
         if(!regexCity.test(ville.trim())){
            mssgWeather.textContent = "Le nom du ville doit contenir uniquement des lettres !"
            mssgWeather.classList.remove("text-green-600");
            mssgWeather.classList.add("text-red-500");
            return ;
         }
        mssgWeather.textContent = "Chargement...";

        const location = await getCityCoordinates(ville);

        const weather = await getWeather(
            location.latitude,
            location.longitude
        );

        afficheMeteo(location.name, weather);
        sauvgarderMeteo(location.name, weather);

         mssgWeather.classList.remove("text-red-500");
         mssgWeather.classList.add("text-green-600");
         mssgWeather.textContent = "Météo mise à jour avec succès.";

    } catch (e) {
        
        console.log(e);
        if (e.message === "CITY_NOT_FOUND") {
            mssgWeather.textContent = "Ville introuvable.";
        } else {
            mssgWeather.textContent = "Erreur lors du chargement de la météo.";
        }
        mssgWeather.classList.remove("text-green-600");
        mssgWeather.classList.add("text-red-500");

        
    }
    setTimeout(() => {
                    mssgWeather.textContent = "";
                }, 3000);

}


const meteoSauvegardee = recupereMeteo();
if (meteoSauvegardee) {
    afficheMeteo(
        meteoSauvegardee.ville,
        meteoSauvegardee.meteo
    );
}else{
        recherchMeteo("Safi");
    }
