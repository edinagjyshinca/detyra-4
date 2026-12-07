const dyProdukte=35;
const produkti1=24;
const produkti2=dyProdukte-produkti1;

const cmimiPaZbritje=produkti1+produkti2;
const zbritja=15;
const cmimiMeZbritje=(cmimiPaZbritje*100)-zbritja;

const trasnporti=4;
const cmimiTotal=cmimiMeZbritje+trasnporti;

console.log("Çmimi total per dy produktet eshte: " + dyProdukte + " euro");
console.log("Çmimi i produktit te pare eshte: " + produkti1 + " euro");
console.log("Çmimi i produktit te dyte eshte: " + produkti2 + " euro");
console.log("Çmimi pa zbritje eshte: " + cmimiPaZbritje + " euro");
console.log("Zbritja eshte: " + zbritja + "euro");
console.log("Çmimi me zbritje eshte: " + cmimiMeZbritje + " euro");

