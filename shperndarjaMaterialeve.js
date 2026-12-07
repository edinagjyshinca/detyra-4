const fletetGjithsej = 157;
const fletePerStudent = 6;

const grupetEPlota = parseInt(fletetGjithsej / fletePerStudent);
const fletetEMbetura = fletetGjithsej % fletePerStudent;

console.log("Fletë gjithsej: " + fletetGjithsej);
console.log("Grupe të plota prej " + fletePerStudent + " fletësh: " + grupetEPlota);
console.log("Fletë të mbetura: " + fletetEMbetura);
console.log("Kontrolli: (" + grupetEPlota + " * " + fletePerStudent + ") + " + fletetEMbetura + " = " + (grupetEPlota * fletePerStudent + fletetEMbetura));