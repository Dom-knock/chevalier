
Je vois 3 phases dans le jeu

1/configuration du hero dans un panneau de control :nom, classe, arme, aura et bouclier

2/Au click lancer l'attaque==> formulaire valide==>nom du hero OK
==> le dragon apparait et le bouton attaque devient disponible
==> chaque click sur ce bouton utilise la puissance choisi pour reduire la vie du dragon

3/==> quand la vie du dragon tombe a zero==>affichage victoire==>butin

////////////////////////////////////////////////////////////////////////////////////


1/  .formulaire.arene.hero.arme.bouclier.dragon.barre de vie.zone de victoire.zone recompense.inventaire.piece d'or

faire le lancement de combat : valider==>nom afficher==> le dragon aaficher==> bouton d'attaque

2/ Systeme de degat chaque click baisse la vie

3/ victoire quand vie = 0 ==>message/arret du combat/apparition des recompenses

4/ faire inventaire==>ajouter/jeter/vendre


/////////////////////////////////////////////////////////////////////////////////////////

arene du chevalier(on met a jour notre hero)
mettreAjourNomHero() mettreAjourClasseHero() mettreAjourAura() mettreAjourBouclier() mettreAjourPuissance
getElementById/ querySelector/ textContent /.value/ checked

partie combat
verifierNom() lancerCombat() attaquerDragon() mettreAJourBarreVie() verifierVictoire
submit (validation,apparition dragon,bouton attaquer)/ eventPreventDefaut (condition if/message d'erreur)
vieDragon = 100 ==> on lit la puissance du hero==>on retire cette valeur au dragon==>on empeche la vie de passer a zero==>on met a jour la barre de vie(variable,calcule,condition)
partie recompense
recompenseAleatoire() afficherRecompense() ajouterInventaire() vendreObjet() jeterObjet()
apparation d'un objet==ajout dans une liste (ul) supression .remove() besoin tableau creer element==> CreateElement


//////////////////////////////////////////////////////////////////////////////////////////
HTML 
3 zone
1/titre general 2/panneau de control a gauche 3/arene a droite
dans l'arene prevoir zone du hero/zone du dragon/zone inventaire

1 section jeu conteneur principal dedans deux section une gauche et une droite
dans le panneau de control on va faire un formulaire donc ==> form
titre==>nom du hero==>champs pour taper le nom==>choix entre 3 class==>
nrj magique + couleur==>puissance avec barre min=1 max=10==>choix boucier zone a cliquer==>bouton attack

1section zone arene
nom du hero==>image du hero==>barre de vie==>==>boutton attaquer 

/////////////////////////////////////////////////////////////////////////////////////////

JAVASCRIPT

4 types d'action ECOUTER / ATTENDRE UN EVENEMENT / MODIFIER LE CONTENU / MODIFIER APPARENCE

nom tapé dans l'input s'aafiche dans l'arene la classe choisie change l'image du hero la couleur choisi
change l'aura du hero la case bouclier affioche ou cahe le bouclier



FORMULAIRE REMPLI
      |
      | clic sur "Lancer l'attaque !"
      V
ECOUTER LE SUBMIT
      |
      |-- empêcher le rechargement
      |-- vérifier le nom
      |
      |---- si erreur
      |         afficher message
      |
      |---- si c'est bon
      |         afficher dragon
      |         afficher bouton "Attaquer"
      |         passer en mode combat
      V
COMBAT PRET

une zone dragon ==>a cacher au chargement
un bouton attaquer==> a cacher au chargement

au chargement :
dragon = caché
bouton attaquer = caché

après validation :
dragon = visible
bouton attaquer = visible

1 on clique sur lance l'attaque/ 2js intercepte le submit/ 3js empeche le rechargement de la page
4/js lit la valeur nomHeros.value 5/js verifie la longuer du texte 
==>nom trop court==>erreur arrter la function si longueur <3
==> nom >3 valide==>aaficher le dragon==>afficher le bouton attaquer==>lancer le mode combat (effacer si message erreur avant)
///////////////////////////////////////////////////////////////////////////////////////////////

preparation
js==>recupere les elements==>js ecoute les evenements==>js modifie le DOM==>l'interface change a l'ecran
formulaire-heros
     |
     | événement : "submit"
     V
event.preventDefault()
     |
     V
JS lit nomHeros.value
     |
     |---- longueur < 3 ? ---- oui ----> erreurNom.textContent
     |                         |
     |                         ---> stop
     |
     |---- non -----------------------> erreur effacée
                                       zoneDragon affichée
                                       boutonAttaquer affiché

variable etat vieDragon 

boutonAttaquer
     |
     | événement : "click"
     V
JS lit puissance.value
     |
     V
degats = Number(puissance.value)
     |
     V
vieDragon = vieDragon - degats
     |
     |---- vieDragon < 0 ? ---- oui ----> vieDragon = 0
     |                          non ----> garder la valeur
     V
barreVieDragon.style.width = vieDragon + "%"
     |
     |---- vieDragon === 0 ? ---- oui ----> message victoire
     |                           |
     |                           ---> boutonAttaquer caché
     |
     |---- non -----------------> combat continue

     pour la barre de vie du dragon quand il a 100pts la barre est pleine donc 100%
     si vieDragon = 80 la barre-vie-conteneur fera 80% de sa largeur donc je dois avec un.style permettre de
     reduire la barre 

     