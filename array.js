// let filmes = ["Vingadores", "Jack sparrow", "atlantida"]

// console.log(filmes)

// 1. Variáveis e Operadores

// Exercício 1

// let nome = "Nicollas"
// console.log(`Olá, ${nome}!`)

// Exercício 2

// let a = 2
// let b = 6

// console.log(a + b)
// console.log(a - b)
// console.log(a * b)
// console.log(a / b)

// Exercício 3

// let celsius = 31
// let fahrenheit = celsius * 1.8 + 32

// console.log(fahrenheit)

// 2. ESTRUTURAS CONDICIONAIS

// Exercício 4

// let num = 0

// if(num > 0){
//     console.log("É positivo")
// }else if(num < 0){
//     console.log("É negativo")
// }else{
//     console.log("É zero")
// }

// Exercício 5

// let num = 5

// if(num % 2 == 0){
//     console.log("É par")
// }else{
//     console.log("É ímpar")
// }

// Exercício 6

// let idade = 15

// if(idade >= 16){
//     console.log("Pode votar")
// }else{
//     console.log("Não pode votar")
// }

// 3. LAÇOS DE REPETIÇÃO

// Exercício 7

// for(let contagem = 1; contagem <= 100; contagem ++){
//     console.log(contagem)
// }

// Exercício 8

// let num = 2

// for(let num_multiplicador = 1; num_multiplicador <= 10; num_multiplicador++){
//     calculo = num * num_multiplicador
//     console.log(calculo)
// }

// Exercício 9

// let contador = 0

// for(let soma = 1; soma <= 100; soma++){
//     contador += soma
//     console.log(contador)
// }

// 4. ARRAYS E LAÇOS

// Exercício 10

// let frutas = ["maçã", "banana", "uva", "laranja", "pêra"]

// for(let i = 0; i < frutas.length; i++){
//     console.log(frutas[i])
// }

// Exercício 11

// let num = [0,5,10,10,10]
// let soma = 0

// for(let i = 0; i < num.length; i++){
//     soma += num[i]
//     if(i == (num.length - 1)){
//         console.log(soma)
//     }
// }

// Exercício 12

// let num = [17,31,22]

// if(num[0] > num[1] && num[0] > num[2]){
//     console.log("O primeiro número é maior")
// }else if(num[1] > num[0] && num[1] > num[2]){
//     console.log("O segundo número é maior")
// }else{
//     console.log("O terceiro número é maior")
// }

// 5. FUNÇÕES

// Exercício 13

// function soma(x,y){
//     return x + y
// }

// console.log(soma(2,6))

// Exercício 14

// function nome(a){
//     return "Ola, bem vindo "+ a 
// }

// console.log(nome("Leo"))

// Exercício 15
// let i = 2

// function primo_nãoprimo(x){
//     while(i < x){
//         if(x % i == 0){
//             return "Não é primo"
//         }
//         i++
//     }
//     return "É primo"
// }

// console.log(primo_nãoprimo(15))