
let n1 = 7.4;
let n2 = 6.3;
let n3 = 4.0;

let media = (n1 + n2 + n3) / 3;

console.log("A média das notas é:", media.toFixed(2));

if (media >= 7) {
    console.log("Aluno aprovado");
} else if (media >= 5 && media < 7) {
    console.log("Aluno em recuperação");
} else {
    console.log("Aluno foi reprovado");
}
