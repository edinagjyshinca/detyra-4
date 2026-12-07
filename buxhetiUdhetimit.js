const buxhetiAkomodim=96;
const buxhetiTransport=42;
const buxhetiUshqim=57;
const nrPersonave=3;

const buxhetiTotal=buxhetiAkomodim + buxhetiTransport + buxhetiUshqim;
const pjesaPerPerson=buxhetiTotal/nrPersonave;

const personBuxheti=80;
const buxhetiMbetur=personBuxheti-buxhetiTotal;

console.log("Buxheti ptoal per uhdetim eshte :"+buxhetiTotal + "euro");
console.log("Buxheti i mbetur per person eshte:"  + buxhetiMbetur +"euro");
