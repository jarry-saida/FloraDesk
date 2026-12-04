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

