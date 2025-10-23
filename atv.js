//Questão 1:

const filmes = ["Matrix", "Avatar"];
filmes.push("Interstellar");
console.log(filmes);

//Questão 2:

let numeros = [10, 20, 30, 40, 50];
numeros.pop();
console.log(numeros);

//Questão 3:

const frutas = ["maçã", "banana"];
frutas.unshift("uva");
console.log(frutas);

//Questão 4:

let linguagens = ["HTML", "CSS", "JavaScript", "Python"];
linguagens.shift();
console.log(linguagens);

//Questão 5:

let carros = ["Fiat", "Ford", "Honda"];
carros.splice(1,1,"Toyota");
console.log(carros);

//Questão 6:

let letras = ["a", "b", "c", "d", "e"];
let letras2 = letras.slice(1,4);
console.log(letras2);

//Questão 7:

let numeros2 = [45, 12, 8, 32, 19];
numeros2.sort((a,b) => a-b);
console.log(numeros2);

//Questão 8:

let notas = [5.5, 7.0, 8.2, 4.9, 9.5];
let maiorqueseis = notas.filter((numero) => numero >6);
console.log(maiorqueseis);
let numerosarredondados = maiorqueseis.map(numero => Math.round(numero));
console.log(numerosarredondados);



