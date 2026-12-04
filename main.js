import villesMaroc from "./data/villesMaroc.js";
import {
    dataPlants, AfficherPlantes, AfficherStatistique,
    supprimerSwal, modificationSwal, AjouterPlant,
    afficherSelectSort, RegexModal, filterSelect, searchInput, afficherPlantesFiltrees
}
    from "./ui/Inventaire.js";
import { afficherSelectVille, selectVille, donnerConseil } from "./ui/weather.js"
import getData from "./API/weatherApi.js"
// console.log(plants);
AfficherStatistique(dataPlants);
AfficherPlantes(dataPlants);
const modalDelete = document.querySelector("#modalDelete");
// console.log(modalDelete);
const modalEditPlant = document.querySelector("#modalEditPlant");
// console.log(modalEditPlant);
const inputName = document.querySelector("#editPlantName");
const inputImage = document.querySelector("#editPlantImage");
const selectCategory = document.querySelector("#editPlantCategory");
const selectExposition = document.querySelector("#editPlantExposition");
const selectWatering = document.querySelector("#editPlantWatering");
const inputQuantity = document.querySelector("#editPlantQuantity");
const inputPrice = document.querySelector("#editPlantPrice");
// console.log(inputImage,inputName,selectCategory,selectExposition,selectWatering,inputQuantity,inputPrice);
const btnAjouterModale = document.getElementById("btnAjouterModale");
// console.log(btnAjouterModale);
const btnSubmit = document.getElementById("btnSubmit");
// console.log(btnSubmit);
let valueIdDelete;
let valueIdEdit;
document.addEventListener("click", (e) => {
    const target = e.target;
    // console.log(target.closest(".btnDelete"));
    const articlePlant = e.target.closest("[data-id]");
    // console.log(e.currentTarget.closest("[data-id]"));
    if (target.closest(".btnDelete")) {
        modalDelete.showModal();
        // console.log(articlePlant);
        valueIdDelete = articlePlant.dataset.id;
        // console.log(valueIdDelete);
    }
    if (target.closest(".btnEdit")) {
        modalEditPlant.showModal();
        btnAjouterModale.hidden = true;
        btnSubmit.hidden = false;
        // console.log("target", modalEditPlant)
        // console.log("click edit");
        // console.log(articlePlant);
        valueIdEdit = articlePlant.dataset.id;
        // console.log(valueIdEdit);
        const ValuePlant = dataPlants.find((plant) => plant.id === valueIdEdit);
        // console.log(ValuePlant);
        // console.log(ValuePlant.name);
        // console.log(ValuePlant.image);
        inputName.value = ValuePlant.name;
        inputName.readOnly = true;
        inputImage.value = ValuePlant.image;
        inputImage.readOnly = true;
        selectCategory.value = ValuePlant.category;
        selectExposition.value = ValuePlant.exposition;
        selectExposition.disabled = true;
        selectWatering.value = ValuePlant.watering;
        selectWatering.disabled = true;
        inputQuantity.value = ValuePlant.quantity;
        inputPrice.value = ValuePlant.price;
    }
});
const btnConfirmDelete = document.querySelector("#confirmDelete");
// console.log(btnConfirmDelete);
const btnAnnulerDelete = document.querySelector("#annulerDelete");
// console.log(btnAnnulerDelete);
btnAnnulerDelete.addEventListener("click", () => modalDelete.close());
btnConfirmDelete.addEventListener("click", () => {
    const index = dataPlants.findIndex((plant) => valueIdDelete == plant.id);
    // console.log(index);
    dataPlants.splice(index, 1);
    // console.log("newdata " ,dataPlants);
    modalDelete.close();
    supprimerSwal();
    AfficherStatistique(dataPlants);
    AfficherPlantes(dataPlants);
});
const btnAnnulerEdit = document.querySelector("#btnAnnulerEdit");
btnAnnulerEdit.addEventListener("click", () => modalEditPlant.close());
const formEditPlant = document.querySelector("#formEditPlant");
// console.log(formEditPlant);
btnAjouterModale.addEventListener("click", AjouterPlant);
formEditPlant.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!RegexModal()) {
        return;
    }
    const ValuePlant = dataPlants.find((plant) => plant.id == valueIdEdit);
    if (!ValuePlant) return;
    ValuePlant.name = inputName.value;
    ValuePlant.image = inputImage.value;
    ValuePlant.category = selectCategory.value;
    ValuePlant.exposition = selectExposition.value;
    ValuePlant.watering = selectWatering.value;
    ValuePlant.quantity = Number(inputQuantity.value);
    ValuePlant.price = Number(inputPrice.value);
    // console.log(ValuePlant);
    modificationSwal();
    AfficherPlantes(dataPlants);
    AfficherStatistique(dataPlants);
    modalEditPlant.close();
});
const btnAdd = document.querySelector("#btnAdd");
btnAdd.addEventListener("click", () => {
    formEditPlant.reset();
    btnSubmit.hidden = true;
    btnAjouterModale.hidden = false;
    modalEditPlant.showModal();
});
afficherSelectSort();
const sortSelect = document.querySelector("#sortSelect");
// console.log(sortSelect);
sortSelect.addEventListener("change", () => {
    afficherPlantesFiltrees();
});
filterSelect.addEventListener("change", afficherPlantesFiltrees);
searchInput.addEventListener("input", afficherPlantesFiltrees);
afficherSelectVille();
const BtnSearchVille = document.querySelector("#searchVille");
// console.log(BtnSearchVille);
const titreVille = document.querySelector("#villeTitre");
const elementTemperature = document.querySelector("#température");
const elementVent = document.querySelector("#vent");
const elementPrécipitations = document.querySelector("#précipitations");
const elementRisque = document.querySelector("#risque");
// console.log(titreVille,elementPrécipitations,elementRisque,elementTemperature,elementVent);
const elementConseil = document.getElementById("conseil");
console.log(elementConseil);
const divInfoVille = document.querySelector("#divInfoVille");
// console.log(divWeatherResult);
const divErrorMessage = document.getElementById("errorMessage");
// console.log(divErrorMessage);
BtnSearchVille.addEventListener("click", async () => {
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
        const conseil = donnerConseil(temperatureValue,ventValue,précipitationsValue);
        elementConseil.textContent = conseil;
        titreVille.textContent = `${villeSelect.name} , Maroc`
        elementTemperature.textContent = `${temperatureValue} ${uniteTemperature}`;
        elementVent.textContent = `${ventValue} ${uniteVent}`;
        elementPrécipitations.textContent = `${précipitationsValue} ${unitePrécipitations}`;
        elementRisque.textContent = `${risqueValue} ${uniteRisque}`;
    } catch (error) {

        console.error("Erreur :", error);
        titreVille.textContent = `Erreur lors du chargement de la météo`;
        divInfoVille.hidden = true;
        divErrorMessage.classList.remove("hidden");
        // console.log(divErrorMessage);
    }
});
const btnRéessayer = document.getElementById("btnRéessayer");
btnRéessayer.addEventListener("click", () => {
    divInfoVille.hidden = false;
    divErrorMessage.classList.add("hidden");
    AfficherPlantes(dataPlants);
    AfficherStatistique(dataPlants);
});


