
//je vais chercher mes elements 
const nomHeros = document.getElementById("nom-heros");
const classeHeros = document.getElementById("classe-heros");
const couleurAura = document.getElementById("couleur-aura");
const bouclier = document.getElementById("bouclier");
const puissance = document.getElementById("puissance");
//recuperation partie arene
const nomAfficherHeros = document.getElementById("nom-affiche-heros");
const imageHeros = document.getElementById("image-heros");
const imageArme = document.getElementById("image-arme");
const imageBouclier = document.getElementById("image-bouclier");
const valeurPuissance = document.getElementById("valeur-puissance");
const barreDeVieDragon = document.getElementById("barre-vie-dragon");

// zone visuel du hero
const zoneHeros = document.querySelector(".zone-heros");
//zone de combat
const formulaire = document.getElementById("formulaire-heros");
const erreurNom = document.getElementById("erreur-nom");
const zoneDragon = document.getElementById("zone-dragon");
const boutonAttaquer = document.getElementById("bouton-attaquer");
//pv dragon (modifiable)
let vieDragon = 100;

//miroir du nom du heros
nomHeros.addEventListener("input", function(){
    if (nomHeros.value ==="") {
        nomAfficherHeros.textContent = "Heros inconnu";
    }else {
        nomAfficherHeros.textContent = nomHeros.value;

    }
});

//changement de classe
classeHeros.addEventListener("change", function() {
    if (classeHeros.value === "guerrier") {
        imageHeros.src = "images/guerrier.png";
        imageArme.src = "images/epee.png";
    }else if (classeHeros.value === "mage") {
        imageHeros.src = "images/mage.png";
        imageArme.src = "images/baton.png";
    }else if (classeHeros.value === "archer") {
        imageHeros.src = "images/archer.png";
        imageArme.src = "images/arc.png";
    }
});

//changement de la couleur de l'aura
couleurAura.addEventListener("input", function () {
    zoneHeros.style.boxShadow = "0 0 20px " + couleurAura.value;
});

// afficher ou cacher le bouclier(cocher la case)
bouclier.addEventListener("change", function() {
    if (bouclier.checked) {
        imageBouclier.style.display = "block";
    }else {
        imageBouclier.style.display = "none"
    }
});

//affichage de la valeur de puissance

puissance.addEventListener("input", function() {
    valeurPuissance.textContent = puissance.value;
});


//lancement du combat
formulaire.addEventListener("submit",function(event) {
    event.preventDefault();

    const nom = nomHeros.value;

    if(nom.length <3) {
        erreurNom.textContent = "Le nom doit contenir au moins 3 lettres";
        erreurNom.style.color = "red";
        return;
    }

    erreurNom.textContent = "";

    zoneDragon.style.display = "block";
    boutonAttaquer.style.display = "block";
    

});

//////////////////////////////////////////////////////////////////////
//partie combat
boutonAttaquer.addEventListener("click",function() {
    let degats = Number(puissance.value)

    vieDragon = vieDragon - degats ;

    if (vieDragon < 0) {
        vieDragon = 0;
    }

    barreDeVieDragon.style.width = vieDragon + "%";

    if (vieDragon === 0) {
        nomAfficherHeros.textContent = nomHeros.value + " a vaincu le dragon !"
        boutonAttaquer.style.display = "none";
    }
});


