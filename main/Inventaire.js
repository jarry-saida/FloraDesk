import plants from "../data/plants.js";
// console.log(plants);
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
                
                <div class = "px-6 py-4 flex flex-col gap-0.5" id = "DivInfoPlant">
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
            const DivInfoPlant = document.querySelectorAll("#DivInfoPlant");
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
        console.log("target", modalEditPlant)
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
    AfficherStatistique(dataPlants);
    AfficherPlantes(dataPlants);
});
const btnAnnulerEdit = document.querySelector("#btnAnnulerEdit");
btnAnnulerEdit.addEventListener("click", () => modalEditPlant.close());
const formEditPlant = document.querySelector("#formEditPlant");
// console.log(formEditPlant);
formEditPlant.addEventListener("submit", (e) => {
    e.preventDefault();
    const ValuePlant = dataPlants.find((plant) => plant.id === valueIdEdit);
    ValuePlant.name = inputName.value;
    ValuePlant.image = inputImage.value;
    ValuePlant.category = selectCategory.value;
    ValuePlant.exposition = selectExposition.value;
    ValuePlant.watering = selectWatering.value;
    ValuePlant.quantity = inputQuantity.value;
    ValuePlant.price = inputPrice.value;
    modalEditPlant.close();
    AfficherPlantes(dataPlants);
    AfficherPlantes(dataPlants);
});




