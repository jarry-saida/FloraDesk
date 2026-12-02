import plants from "../data/plants.js";
// console.log(plants);
function modificationSwal() {
    Swal.fire({
        title: "Modification réussie !",
        icon: "success",
        confirmButtonText: "Annuler",
        confirmButtonColor: "#394832"
    });
}
function supprimerSwal() {
    Swal.fire({
        title: "Suppression réussie !",
        icon: "success",
        confirmButtonText: "Annuler",
        confirmButtonColor: "#394832"
    });
}
function ajouterSwal() {
    Swal.fire({
        title: "ajouter réussie !",
        icon: "success",
        confirmButtonText: "Annuler",
        confirmButtonColor: "#394832"
    });
}
const dataPlants = plants;
// console.log(dataPlants);
const spanTotalReferences = document.querySelector("#totalReferences");
// console.log(spanTotalReferences);
const spanTotalQuantity = document.querySelector("#totalQuantity");
// console.log(spanTotalQuantity);
const spanTotalValue = document.querySelector("#totalValue");
// console.log(spanTotalValue);
function AfficherStatistique(dataPlants) {

    spanTotalReferences.textContent = dataPlants.length;

    const TotalValue = dataPlants.reduce((total, plant) => {
        return total + (plant.quantity * plant.price);
    }, 0);
    // console.log(TotalValue);
    spanTotalValue.textContent = `${TotalValue.toFixed(2)} DH`;

    const totalStock = dataPlants.reduce((total, plant) => {
        return total + plant.quantity;
    }, 0);
    // console.log(totalStock);
    spanTotalQuantity.textContent = totalStock;
}
AfficherStatistique(dataPlants);
const SectionPlants = document.querySelector("#plantsSection");
// console.log(SectionPlants);
function AfficherPlantes(dataPlants) {
    SectionPlants.innerHTML = "";
    for (let i = 0; i < dataPlants.length; i++) {
        SectionPlants.innerHTML += `
            <article data-id = "${dataPlants[i].id}"  class="flex flex-col w-full bg-white rounded-xl shadow-md  hover:shadow-xl sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]
                xl:w-[calc(25%-18px)]" >
                
                <img src="${dataPlants[i].image}" alt="${dataPlants[i].name}" class="imgPlant w-full h-48">
                
                <div class = "px-6 py-4 flex flex-col gap-0.5 DivInfoPlant">
                    <h2 id = "namePlant" class="text-xl text-green-800">${dataPlants[i].name}</h2>

                    <p class="catégoriePlant text-sm text-gray-700"><strong>Catégorie :</strong> ${dataPlants[i].category}</p>
                    <p class=" expositionPlant text-sm text-gray-700"><strong>Exposition :</strong> ${dataPlants[i].exposition}</p>
                    <p class="wateringPlant text-sm text-gray-700"><strong>Arrosage :</strong> ${dataPlants[i].watering}</p>
                    <p class="quantitéPlant text-sm text-gray-700"><strong>Quantité :</strong> ${dataPlants[i].quantity}</p>
                    <p class=" pricePlant text-sm text-gray-700"><strong>Prix unitaire :</strong> ${dataPlants[i].price} DH</p>

                    <p class="mt-2 pt-3 border-t border-gray-200 text-green-800 text-lg"><strong>Prix total :</strong>
                        ${(dataPlants[i].quantity * dataPlants[i].price).toFixed(2)} DH
                    </p>
                    <button
                    type="button"
                    class=" btnDelete bg-red  bg-red-500 text-white px-5 py-3 text-sm sm:text-base rounded-lg  w-full md:w-auto md:px-8"
                    >
                    Supprimer
                    </button>
                    <button
                    type="button"
                    class="btnEdit bg-green-600 text-white  px-5 py-3 text-sm sm:text-base rounded-lg  w-full md:w-auto md:px-8"
                    >
                    Modifier
                    </button>
                </div>

            </article>
    `;
        if (dataPlants[i].quantity <= 5) {
            const Critique = document.createElement("p");
            Critique.textContent = "Stock critique";
            Critique.className = "text-red-700 px-3 py-1 rounded-full text-sm ";
            // console.log(Critique);
            const DivInfoPlant = document.querySelectorAll(".DivInfoPlant");
            // console.log(DivInfoPlant);
            DivInfoPlant[i].before(Critique);
        }
    }

}
AfficherPlantes(dataPlants);
//wselt anani ndir supprimer 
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
let valueIdDelete;
let valueIdEdit;
const btnAjouterModale = document.getElementById("btnAjouterModale");
// console.log(btnAjouterModale);
const btnSubmit = document.getElementById("btnSubmit");
// console.log(btnSubmit);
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
        inputImage.value = ValuePlant.image;
        selectCategory.value = ValuePlant.category;
        selectExposition.value = ValuePlant.exposition;
        selectWatering.value = ValuePlant.watering;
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
function AjouterPlant() {
    if (!RegexModal()) {
        return;
    }
    btnSubmit.hidden = true;
    btnAjouterModale.hidden = false;
    const newPlant = {
        id: Date.now().toString(),
        name: inputName.value,
        scientificName: inputName.value,
        category: selectCategory.value,
        exposition: selectExposition.value,
        watering: selectWatering.value,
        quantity: Number(inputQuantity.value),
        price: Number(inputPrice.value),
        image: inputImage.value
    };
    // console.log(newPlant);
    dataPlants.push(newPlant);
    ajouterSwal();
    AfficherPlantes(dataPlants);
    AfficherStatistique(dataPlants);
    modalEditPlant.close();
}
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
const divNom = document.getElementById("DivNom");
// console.log(divNom);
function regexNom() {
    const nomRegex = /^[a-zA-ZÀ-ÿ\s'-]{2,}$/;
    const valueNom = inputName.value.trim();
    // console.log(valueNom);
    if (nomRegex.test(valueNom)) {
        divNom.querySelector("span")?.remove();
        return true;
    } else {
        divNom.querySelector("span")?.remove();
        const span = document.createElement("span");
        span.textContent = "Vous avez entrer un nom invalide";
        // console.log(span);
        span.style.color = "red";
        // console.log(divNom);
        divNom.appendChild(span);
        // console.log(divNom);
        return false;
    }
}
const divQuntity = document.getElementById("DivQuantity");
function regexQuantity() {
    const quantiteRegex = /^\d+$/;
    const valueQuantity = inputQuantity.value;
    if (quantiteRegex.test(valueQuantity)) {
        divQuntity.querySelector("span")?.remove();
        return true;
    } else {
        divQuntity.querySelector("span")?.remove();
        const span = document.createElement("span");
        span.textContent = "Vous avez entrer une quantity invalide";
        span.style.color = "red";
        divQuntity.appendChild(span);
        return false;
    }
}
const divPrice = document.getElementById("DivPrice");
function regexPrice() {
    const prixRegex = /^\d+(\.\d{1,2})?$/;
    const valuePrice = inputPrice.value;
    if (prixRegex.test(valuePrice)) {
        divPrice.querySelector("span")?.remove();
        return true;
    } else {
        divPrice.querySelector("span")?.remove();
        const span = document.createElement("span");
        span.textContent = "Vous avez entrer un prix invalide";
        span.style.color = "red";
        divPrice.appendChild(span);
        return false;
    }
}
const divImage = document.getElementById("DivImage");
function regexImage() {
    const imageRegex = /^https:\/\/[^\s]+$/;
    const valueURL = inputImage.value;
    if (valueURL === "" || imageRegex.test(valueURL)) {
        divImage.querySelector("span")?.remove();
        return true;
    } else {
        divImage.querySelector("span")?.remove();
        const span = document.createElement("span");
        span.textContent = "Vous avez entrer un URL invalide";
        span.style.color = "red";
        divImage.appendChild(span);
        return false;
    }
}
const divCategorie = document.getElementById("DivCategorie");
function regexCategorie() {
    const valueCategorie = selectCategory.value;
    if (valueCategorie) {
        divCategorie.querySelector("span")?.remove();
        return true;
    } else {
        divCategorie.querySelector("span")?.remove();
        const span = document.createElement("span");
        span.textContent = "choisir un catégorie";
        span.style.color = "red";
        divCategorie.appendChild(span);
        return false;
    }
}
const divExposition = document.getElementById("DivExposition");
function regexExposition() {
    const valueExposition = selectExposition.value;
    if (valueExposition) {
        divExposition.querySelector("span")?.remove();
        return true;
    } else {
        divExposition.querySelector("span")?.remove();
        const span = document.createElement("span");
        span.textContent = "choisir un exposition";
        span.style.color = "red";
        divExposition.appendChild(span);
        return false;
    }
}
const divWatering = document.getElementById("DivWatering");
function regexWatering() {
    const valueWateing = selectWatering.value;
    if (valueWateing) {
        divWatering.querySelector("span")?.remove();
        return true;
    } else {
        divWatering.querySelector("span")?.remove();
        const span = document.createElement("span");
        span.textContent = "choisir un arrosage";
        span.style.color = "red";
        divWatering.appendChild(span);
        return false;
    }
}
function RegexModal() {
    const nom = regexNom();
    const quantity = regexQuantity();
    const price = regexPrice();
    const image = regexImage();
    const categorie = regexCategorie();
    const exposition = regexExposition();
    const watering = regexWatering();

    return nom && price && image && categorie && watering && quantity && exposition;
}
const Divsort = document.querySelector("#Divsort");
const VALUE_OPTIONS_SORT = {
    nameCroissant: "name-cr",
    nameDecroissant: "name-desc",
    prixCroissant: "price-cr",
    prixDecroissant: "price-desc",
    quantityCroissant: "quantity-cr",
    quantityDecroissant: "quantity-desc"
}
function afficherSelectSort() {
    Divsort.innerHTML = `
                <select id="sortSelect"
                    class="w-full px-3 py-3 text-sm sm:px-4 sm:text-base bg-white border border-[#E5DCCF] rounded-lg text-[#394832]">
                    <option value="">Trier par</option>
                    <option value="${VALUE_OPTIONS_SORT.nameCroissant}">Nom (A-Z)</option>
                    <option value="${VALUE_OPTIONS_SORT.nameDecroissant}">Nom (Z-A)</option>
                    <option value="${VALUE_OPTIONS_SORT.prixCroissant}">Prix (croissant)</option>
                    <option value="${VALUE_OPTIONS_SORT.prixDecroissant}">Prix (décroissant)</option>
                    <option value="${VALUE_OPTIONS_SORT.quantityCroissant}">Quantité (croissante)</option>
                    <option value="${VALUE_OPTIONS_SORT.quantityDecroissant}">Quantité (décroissante)</option>
                </select>
    `
}
afficherSelectSort();
const sortSelect = document.querySelector("#sortSelect");
// console.log(sortSelect);
function sortPlants() {
    const valueSelectSort = sortSelect.value;
    // console.log(valueSelectSort);
    switch (valueSelectSort) {
        case VALUE_OPTIONS_SORT.nameCroissant:
            dataPlants.sort((a, b) => a.name.localeCompare(b.name));
            // console.log(dataPlants);
            AfficherPlantes(dataPlants);
            AfficherStatistique(dataPlants);

            break;
        case VALUE_OPTIONS_SORT.nameDecroissant:
            dataPlants.sort((a, b) => b.name.localeCompare(a.name));
            AfficherPlantes(dataPlants);
            AfficherStatistique(dataPlants);

            break;
        case VALUE_OPTIONS_SORT.prixCroissant:
            dataPlants.sort((a, b) => a.price - b.price);
            AfficherPlantes(dataPlants);
            AfficherStatistique(dataPlants);

            break;
        case VALUE_OPTIONS_SORT.prixDecroissant:
            dataPlants.sort((a, b) => b.price - a.price);
            AfficherPlantes(dataPlants);
            AfficherStatistique(dataPlants);

            break;
        case VALUE_OPTIONS_SORT.quantityCroissant:
            dataPlants.sort((a, b) => a.quantity - b.quantity);
            AfficherPlantes(dataPlants);
            AfficherStatistique(dataPlants);

            break;
        case VALUE_OPTIONS_SORT.quantityDecroissant:
            dataPlants.sort((a, b) => b.quantity - a.quantity);
            AfficherPlantes(dataPlants);
            AfficherStatistique(dataPlants);

            break;
    }

}
sortSelect.addEventListener("change", sortPlants)









