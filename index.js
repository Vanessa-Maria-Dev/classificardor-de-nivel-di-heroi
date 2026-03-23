let nameHero ="vanessa"
let xpDoHeroi = 500000
let nivelHero


if(xpDoHeroi <= 1000){
  nivelHero = "Ferro"
  
} else if (xpDoHeroi >= 1001 && xpDoHeroi <= 2000 ) {
    nivelHero = "Bronze"

}else if (xpDoHeroi >= 2001 && xpDoHeroi <= 5000 ) {
    nivelHero = "Prata"

}else if (xpDoHeroi >= 5001 && xpDoHeroi <= 7000) {
     nivelHero = "ouro"

}else if (xpDoHeroi >= 7001 && xpDoHeroi <= 8000){
     nivelHero = "Platina"

}else if (xpDoHeroi >= 8001 && xpDoHeroi <= 9000){
     nivelHero = "Ascendente"

}else if (xpDoHeroi >= 9001 && xpDoHeroi <= 10000){
     nivelHero = "Imortal"

}else {
    nivelHero = "Radiante"

}

console.log("O Héroi de nome " + nameHero + " está no nivel de " + nivelHero)