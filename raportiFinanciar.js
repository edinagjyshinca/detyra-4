const pjesemarresit = 45;
const pagesaPerPerson = 12;

const salla = 180;
const materialet = 95;
const reklama = 60;
const shpenzimeTePaparashikuara = 25;

const teArdhurat = pjesemarresit * pagesaPerPerson;
let shpenzimetTotale = salla + materialet + reklama;
let diferenca = teArdhurat - shpenzimetTotale;

console.log("Te ardhurat: " + pjesemarresit + " x " + pagesaPerPerson + " € = " + teArdhurat + " €");
console.log("Shpenzimet:");
console.log("  Salla: " + salla + " €");
console.log("  Materialet: " + materialet + " €");
console.log("  Reklama: " + reklama + " €");
console.log("Shpenzimet totale: " + shpenzimetTotale + " €");
console.log("Diferenca (fitimi): " + diferenca + " €");

shpenzimetTotale += shpenzimeTePaparashikuara;
diferenca = teArdhurat - shpenzimetTotale;

console.log("Shpenzime te paparashikuara: " + shpenzimeTePaparashikuara + " €");
console.log("Shpenzimet totale te reja: " + shpenzimetTotale + " €");
console.log("Diferenca e re (fitimi): " + diferenca + " €");