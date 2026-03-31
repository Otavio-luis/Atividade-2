let notas = [7, 8, 9, 10];
let soma = 0;
let i = 0;

while (i < notas.length) {
    soma += notas [i];
    i++;
}

let media = soma / notas.length;

console.log("a media é: " + media);