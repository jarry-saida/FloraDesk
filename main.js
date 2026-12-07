import {
    dataPlants, AfficherPlantes, AfficherStatistique,
    supprimerSwal, modificationSwal, AjouterPlant,
    afficherSelectSort, RegexModal, filterSelect, searchInput, afficherPlantesFiltrees
}
    from "./ui/Inventaire.js";
import { afficherSelectVille, afficherMeteoApi } from "./ui/weather.js"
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
        //fct delete
        modalDelete.showModal();
        // console.log(articlePlant);
        valueIdDelete = articlePlant.dataset.id;
        // console.log(valueIdDelete);
    }
    if (target.closest(".btnEdit")) {
        //fct edit
        modalEditPlant.showModal();
        formEditPlant.reset();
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
//fct delete
btnConfirmDelete.addEventListener("click", () => {
    const index = dataPlants.findIndex((plant) => valueIdDelete == plant.id);
    // console.log(index);
    dataPlants.splice(index, 1);
    // console.log("newdata ",dataPlants);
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
//edit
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

    selectWatering.disabled = false;
    selectExposition.disabled = false;
    inputImage.readOnly = false;
    inputName.readOnly = false;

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
BtnSearchVille.addEventListener("click", afficherMeteoApi);
const btnRéessayer = document.getElementById("btnRéessayer");
btnRéessayer.addEventListener("click", () => {
    afficherMeteoApi();
});


