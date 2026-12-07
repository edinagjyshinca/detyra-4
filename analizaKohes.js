const eHene = 95;
const eMart = 80;
const eMerkure = 115;

const totaliMinutave = eHene + eMart + eMerkure;
const totaliOreve = totaliMinutave / 60;
const minutatMbetura = totaliMinutave % 60;

console.log("Totali i mesimit për tri dite eshte: " + totaliMinutave + " minuta");
console.log("Totali në ore esht: " + totaliOreve.toFixed(2) + " orë");
console.log("Minutat e mbetura pas ndarjes me 60 janë: " + minutatMbetura + " minuta");
