const cmimiArtikullit1Tekst = "19.90";
const cmimiArtikullit2Tekst = "8.50";
const sasia1 = 2;
const sasia2 = 3;

const cmimi1 = parseFloat(cmimiArtikullit1Tekst);
const cmimi2 = parseFloat(cmimiArtikullit2Tekst);

const totaliArtikullit1 = cmimi1 * sasia1;
const totaliArtikullit2 = cmimi2 * sasia2;

const shumaPorosise = totaliArtikullit1 + totaliArtikullit2;
const tarifaSherbimit = shumaPorosise * 0.10;
const shumaFinale = shumaPorosise + tarifaSherbimit;

const shumaFinaleFormatizuar = shumaFinale.toFixed(2);

console.log("Artikulli 1: " + sasia1 + " x " + cmimi1.toFixed(2) + " € = " + totaliArtikullit1.toFixed(2) + " €");
console.log("Artikulli 2: " + sasia2 + " x " + cmimi2.toFixed(2) + " € = " + totaliArtikullit2.toFixed(2) + " €");
console.log("Shuma e porosisë: " + shumaPorosise.toFixed(2) + " €");
console.log("Tarifa e shërbimit (10%): " + tarifaSherbimit.toFixed(2) + " €");
console.log("Shuma finale: " + shumaFinaleFormatizuar + " €");
console.log("Tipi i vlerës së formatizuar: " + typeof shumaFinaleFormatizuar);