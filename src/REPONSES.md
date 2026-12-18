Question 1 :

L'état du theme sombre se trouve dans "App.jsx" et est défini à la ligne 14,
Fonctionnement : Apres avoir cliqué sur le bouton, la fonction basculerTheme est appelée, les couleurs sont chnagés grâce au css
Le site retoune donc grâce au ternaire de la lingne  21 de app.js des couleurs en fonction de l'atat du bouton.


Question 2

La fonction reçoit une plante, qui est un objet.
Map parcours le tabelau et renvoie pour chaque plante, un artcile.
key  identifie chaque élément de façon unique et stable et React s’en sert pour savoir quel élément a changé d'un objet à un autre. 

Question 3: 

C'est affiché "Intermédiaire" car c'est la description affichée à l'utilisateur tandis que "intermediaire" est la valeur de la donnée
La couleur vient de la donnée de la plante, appliquée en style en ligne d'apres la ligne css suivante : style={{ backgroundColor: plante.couleur }}.

Question 4 :

Arbre des composants :

 App
    ->Header (sombre, basculerTheme)
    ->Boutique
        ->CartePlante (plante)
    ->Panier (total)
    ->Hero
    ->Footer

Parceque le theme il affecte toutes les pages du site, si on le met dans un components, il n'affectera que ce component



Malik : N1, N2,N6, F1, F2/ Lucresse : N3, N4, N5, F3, F4


