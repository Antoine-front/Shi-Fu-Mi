let scoreJoueur = 0
let scoreOrdi = 0

function jouer(choixJoueur) {

  let choix = ["Pierre", "Feuille", "Ciseaux"];
  let choixOrdi = choix[Math.floor(Math.random() * 3)];

  let resultat = "";

  if (
    (choixJoueur === "Pierre" && choixOrdi === "Ciseaux") ||
    (choixJoueur === "Ciseaux" && choixOrdi === "Feuille") ||
    (choixJoueur === "Feuille" && choixOrdi === "Pierre")
  ){
    resultat = "Gagné"
    scoreJoueur++;

  }else if (choixJoueur === choixOrdi)
{
    resultat = "Egalité"
    
}else {
    resultat = "Perdu"
    scoreOrdi++;
}

  document.getElementById("resultatJoueur").textContent =
    "Joueur(se) : " + choixJoueur;

    document.getElementById("resultatOrdi").textContent =
     "Ordinateur : " + choixOrdi;
     
    document.getElementById("score").textContent =
      "Score : " + scoreJoueur + " - " + scoreOrdi;

    document.getElementById("message").textContent = resultat;

}
function rejouer() {
  scoreJoueur = 0;
  scoreOrdi = 0;
  document.getElementById("resultatJoueur").textContent = "Joueur(se) :";
  document.getElementById("resultatOrdi").textContent = "Ordinateur :";
  document.getElementById("score").textContent = "Score : 0 - 0";
  document.getElementById("message").textContent = "";
  
}