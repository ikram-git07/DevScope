import { isValidUsername } from "./js/utils1.js";

const input = document.querySelector("#recherch-analyse");
const btn = document.querySelector("#analyser");
const erreur = document.querySelector("#erreur");

btn.addEventListener("click", () => {
    const username = input.value.trim();

    if (!isValidUsername(username)) {
        erreur.textContent = "Nom d'utilisateur invalide.";
        return;
    }

    window.location.href = `shortlist.html?query=${encodeURIComponent(username)}`;
});