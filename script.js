let oxigenio = Number(prompt("Inspira a quntidade de oxigênio restante (em litros):"));
let pessoas = Number(prompt("Inspira a quantidade de pessoas em marte:"));
const consumoDiario = 15; // litros por pessoa.

//consumo total é baseado na quantidade de pessoas multiplicado pelo consumo diário por pessoas
let consumoTotaBase = pessoas * consumoDiario;
let diasRestantes = oxigenio / consumoTotaBase;

alert(`Relatório de Marte: Restam ${diasRestantes.toFixed(0)} dias de oxigênio!!`);

alert("oii");