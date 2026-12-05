import villesMaroc from "../data/villesMaroc.js";
import getData from "../API/weatherApi.js"
export const selectVille = document.querySelector("#selectVille");
// console.log(selectVille);
export function afficherSelectVille() {
    for (let i = 0; i < villesMaroc.length; i++) {
        selectVille.innerHTML += `
                    <option value="${villesMaroc[i].id}">${villesMaroc[i].name}</option>
    `
    }
}
const titreVille = document.querySelector("#villeTitre");
const elementTemperature = document.querySelector("#température");
const elementVent = document.querySelector("#vent");
const elementPrécipitations = document.querySelector("#précipitations");
const elementRisque = document.querySelector("#risque");
// console.log(titreVille,elementPrécipitations,elementRisque,elementTemperature,elementVent);
const elementConseil = document.getElementById("conseil");
// console.log(elementConseil);
export const divErrorMessage = document.getElementById("errorMessage");
// console.log(divErrorMessage);
const divLoading = document.getElementById("loading");
// console.log(divLoading);
export async function afficherMeteoApi() {
    divErrorMessage.classList.add("hidden");
    const valueSelectVille = selectVille.value;
    // // console.log(valueSelectVille);
    if (valueSelectVille == "") {
        titreVille.textContent = "Aucune ville choisie";
        elementTemperature.textContent = `---`;
        elementVent.textContent = `---`;
        elementPrécipitations.textContent = `---`;
        elementRisque.textContent = `---`;
        elementConseil.textContent = "---"
        return;
    }
    try {
        divLoading.hidden = false;
        const villeSelect = villesMaroc.find((ville) => valueSelectVille == ville.id);
        // console.log(villeSelect);
        const latitudeValue = villeSelect.latitude;
        const longitudeValue = villeSelect.longitude;
        const data = await getData(latitudeValue, longitudeValue);
        // console.log(data);
        const temperatureValue = data.current.temperature_2m;
        // console.log(temperatureValue);
        const uniteTemperature = data.current_units.temperature_2m;
        const ventValue = data.current.wind_speed_10m;
        // console.log(ventValue);
        const uniteVent = data.current_units.wind_speed_10m;
        const précipitationsValue = data.current.precipitation;
        // console.log(précipitationsValue);
        const unitePrécipitations = data.current_units.precipitation;
        const risqueValue = data.current.relative_humidity_2m;
        // console.log(risqueValue);
        const uniteRisque = data.current_units.relative_humidity_2m;
        const conseil = donnerConseil(temperatureValue, ventValue, précipitationsValue);
        elementConseil.textContent = conseil;
        titreVille.textContent = `${villeSelect.name} , Maroc`
        elementTemperature.textContent = `${temperatureValue} ${uniteTemperature}`;
        elementVent.textContent = `${ventValue} ${uniteVent}`;
        elementPrécipitations.textContent = `${précipitationsValue} ${unitePrécipitations}`;
        elementRisque.textContent = `${risqueValue} ${uniteRisque}`;
    } catch (error) {

        console.error("Erreur :", error);
        titreVille.textContent = `Erreur lors du chargement de la météo`;
        divErrorMessage.classList.remove("hidden");
        // console.log(divErrorMessage);
    } finally {
        divLoading.hidden = true;
    }

}
export function donnerConseil(temperature, vent, precipitation) {
    if (precipitation > 0) {
        return "Risque de pluie : réduire l'arrosage extérieur.";
    }
    else if (temperature >= 30) {
        return "Forte chaleur : surveiller l'hydratation des plantes.";
    }
    else if (temperature <= 10) {
        return "Température basse : protéger les plantes sensibles.";
    }
    else if (vent >= 30) {
        return "Vent fort : protéger les plantes fragiles.";
    }
    else {
        return "Conditions favorables : maintenir un arrosage régulier.";
    }
}

