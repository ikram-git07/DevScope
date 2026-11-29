import { deletcandidat, afichCandidat, editCandidat } from "./config.js";

const container = document.querySelector("#shortlist-container");
const compteur = document.querySelector("#nombre-candidats");
const modal = document.querySelector("#modal");
let candidats = [];
let idModif = null;
const filtre = document.querySelector("#filtre-statut");



function shortlist(users) {
    container.innerHTML = "";
    compteur.textContent = users.length;

    users.forEach(user => {
        container.innerHTML += `
        <div class="card bg-white border border-green-800 rounded-2xl p-6 shadow-md" data-id="${user.id}" >
            <div class="flex items-center gap-5">
                <img src="${user.avatar_url}" alt="Avatar"
                     class="w-16 h-16 rounded-full border-4 border-slate-500 object-cover">
                <div>
                    <h3 class="text-lg font-bold">${user.name}</h3>
                    <div class="flex items-center gap-2">
                        <span class="text-gray-500 text-sm">@${user.login}</span>
                        <span class="text-cyan-700 bg-cyan-100 border border-cyan-300 rounded-lg px-2 py-1 text-xs font-bold">
                            ${user.language || "Non précisé"}
                        </span>
                    </div>
                    <p class="text-cyan-700 italic mt-2">${user.note || "Aucune note"}</p>
                    <p class="text-gray-500 text-sm mt-2">
                        Ajouté le ${new Date(user.created_at).toLocaleDateString("fr-FR")}
                    </p>
                </div>
            </div>
            <div class="flex flex-wrap items-center justify-center gap-3 mt-5">
                <div class="text-lime-500 text-2xl tracking-wider">${"★".repeat(user.rating || 0)}</div>
                 <button class="status text-rose-500 border border-rose-500 rounded-lg px-4 py-2 font-bold hover:bg-rose-500/10">● ${user.statuts || "A contacter"}</button>             
                 <button class="edit text-cyan-700 border border-cyan-700 rounded-lg px-4 py-2 font-bold hover:bg-cyan-500/10">✎ Modifier</button>
                 <button  class="supp text-rose-500 border border-rose-800 rounded-lg px-4 py-2 font-bold hover:bg-rose-500/10">✕ Supprimer</button>
            </div>
        </div>`;
    });
}



container.addEventListener("click", async (e) => {
    console.log(e.target)
    e.target.closest(".card")
    console.log(e.target.closest(".card"))
    const button = e.target.closest(".supp");
    if (!button)
         return;

    const card = button.closest(".card");
    const id = card.dataset.id;

    await supprimer(id, card);

});
// lmodal et modif 

container.addEventListener("click", (e) => {
    const btn = e.target.closest(".edit");
    if (!btn) 
        return;

    idModif = btn.closest(".card").dataset.id;
    const c = candidats.find(u => 
        u.id === idModif);


    document.querySelector("#rating").value = c.rating || 0;
    document.querySelector("#statut").value = c.statuts || "A contacter";
    document.querySelector("#note").value = c.note || "";
    modal.classList.remove("hidden");
});

document.querySelector("#annuler").addEventListener("click", () => {
    modal.classList.add("hidden");
});


document.querySelector("#modal-form").addEventListener("submit", async (e) => {
    e.preventDefault();


    const maj = {
        ...candidats.find(u => u.id === idModif),
        rating: Number(document.querySelector("#rating").value),
        statuts: document.querySelector("#statut").value,
        note: document.querySelector("#note").value.trim()
    };

    try {
        await editCandidat(idModif, maj);
        candidats = candidats.map(u => u.id === idModif ? maj : u);
        afficher();
        modal.classList.add("hidden");

    } catch (err) {
        console.log(err);
        alert("Erreur pendant la modification.");
    }

});

async function init() {
    try {
        candidats = await afichCandidat();
        afficher();

    } catch (e) {
        console.error(e);
        container.innerHTML = `<p class="text-rose-600">Impossible de charger la shortlist.</p>`;
    }
}
init();


async function supprimer(id, card) {
    if (!confirm("Supprimer ce candidat ?"))
        return;

    try {
        await deletcandidat(id);
        candidats = candidats.filter(u => u.id !== id);
        afficher();
    } catch (e) {
        console.error(e);
        alert("Erreur pendant la suppression.");
    }
}


function afficher() {
    const valeur = filtre.value;
    const liste = candidats.filter(u => valeur === "Tous" || (u.statuts || "A contacter") === valeur);
    shortlist(liste);

}
filtre.addEventListener("change", afficher);