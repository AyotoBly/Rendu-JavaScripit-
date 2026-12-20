
let GordonFreeman = {
    name: "Gordon",
    LifePoint: 100,
    precision: 0.8,
    Crowbar: 23,
    healPotion: 30,
    potionUsed: false,
};

let Crane = {
    name: "Crane",
    LifePoint: 150,
    precision: 0.55,
    JumpKick: 30,
    CoupSpecial: 45,
};

let random = Math.random;


/* VERIFICATION PRECISION */

function precisionCheck(attacker) {
    return random() <= attacker.precision;
}


/* VERIFICATION ATTAQUE */

function attackCheck(attacker, turn) {

    if (attacker === GordonFreeman) {
        return attacker.Crowbar;
    } else {

        if (turn % 4 === 0) {
            return attacker.CoupSpecial; /*utilisation de l'IA pour ajouter le système de coup spécial tous les 4 tours*/
        } else {
            return attacker.JumpKick;
        }
    }
}


/* ATTAQUE */

function attack(attacker, defender, turn) {

    console.log(attacker.name + " attaque !");

    if (precisionCheck(attacker)) {

        let damage = attackCheck(attacker, turn);

        defender.LifePoint = defender.LifePoint - damage;

        console.log("Touche !");

        if (attacker === Crane && turn % 4 === 0) {
            console.log("Coup special !");
        }

        console.log("-" + damage + " PV");

    } else {

        console.log("Rate !");
    }

    console.log("Gordon : " + GordonFreeman.LifePoint + " PV");
    console.log("Crane : " + Crane.LifePoint + " PV");
}


/* DEBUT COMBAT */

console.log("DEBUT DU COMBAT");


/* BOUCLE COMBAT */

for (let i = 1; i <= 100 && GordonFreeman.LifePoint > 0 && Crane.LifePoint > 0; i++) {

    console.log("");
    console.log("TOUR " + i);

    /* POTION DE GORDON */

    if (i >= 5 && GordonFreeman.LifePoint <= 40 && GordonFreeman.potionUsed === false) {

        GordonFreeman.LifePoint = GordonFreeman.LifePoint + GordonFreeman.healPotion;

        GordonFreeman.potionUsed = true;

        console.log("Gordon utilise sa potion !");
        console.log("+30 PV");
    }

    /* ATTAQUE GORDON */

    if (GordonFreeman.LifePoint > 0 && Crane.LifePoint > 0) {
        attack(GordonFreeman, Crane, i);
    }

    /* ATTAQUE CRANE */

    if (Crane.LifePoint > 0 && GordonFreeman.LifePoint > 0) {
        attack(Crane, GordonFreeman, i);
    }
}


/* FIN COMBAT */

console.log("");
console.log("FIN DU COMBAT");

console.log("Gordon : " + GordonFreeman.LifePoint + " PV");
console.log("Crane : " + Crane.LifePoint + " PV");

if (GordonFreeman.LifePoint > Crane.LifePoint) {

    console.log("Gordon gagne !");

} else if (Crane.LifePoint > GordonFreeman.LifePoint) {

    console.log("Crane gagne !");

} else {

    console.log("Egalite !");
}
