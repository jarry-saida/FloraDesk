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

