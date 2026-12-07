let stoku = 120;
const shitjaPare = 18;
const shitjaDyte = 27;
const furnizimiRi = 35;
const cmimiNjesise = 6.75;

console.log("Stoku fillestar: " + stoku + " njësi");

stoku -= shitjaPare;
console.log("Pas shitjes së parë (" + shitjaPare + " njësi): " + stoku + " njësi");

stoku -= shitjaDyte;
console.log("Pas shitjes së dytë (" + shitjaDyte + " njësi): " + stoku + " njësi");

stoku += furnizimiRi;
console.log("Pas furnizimit të ri (+" + furnizimiRi + " njësi): " + stoku + " njësi");

const vleraStokut = stoku * cmimiNjesise;
console.log("Vlera e stokut përfundimtar: " + stoku + " x " + cmimiNjesise.toFixed(2) + " € = " + vleraStokut.toFixed(2) + " €");