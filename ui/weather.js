import villesMaroc from "../data/villesMaroc.js";
export const selectVille = document.querySelector("#selectVille");
// console.log(selectVille);
export function afficherSelectVille() {
    for (let i = 0; i < villesMaroc.length; i++) {
        selectVille.innerHTML += `
                    <option value="${villesMaroc[i].id}">${villesMaroc[i].name}</option>
    `   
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

