// Exercício 1

// let idade = 19

// if(idade >= 18){
//     console.log("Entrada permitida")
// }else{
//     console.log("Entrada negada: você precisa ter pelo menos 18 anos")
// }

// Exercício 2

// let nota1 = 6
// let nota2 = 2
// let nota3 = 2
// let media = (nota1 + nota2 + nota3) / 3

// if(media >= 7){
//     console.log("Aprovado")
// }else if(media >= 5 && media <= 6.9){
//     console.log("Recuperação")
// }else{
//     console.log("Reprovado")
// }

// Exercício 3

// let num = 71
// par_impar = num % 2

// if(par_impar == 0){
//     console.log("É Par")
// }else{
//     console.log("É Impar")
// }

// Exercício 4

// let multiplicador = 6

// for(let i = 1; i <= 10; i++){
//     tabuada = multiplicador * i
//     console.log(tabuada)
// }

// Exercício 5

// contagem = 10

// while(contagem != -1){
//     console.log(contagem)
//     if(contagem == 0){
//         console.log("Decolar")
//     }
//     contagem--
// }

// Exercício 6

// let usuario_Cadastrado = "Nicollas"
// let senha_Cadastrada = "Batata"

// let tentativa_Usuario = "Nicollas"
// let tentativa_Senha = "Batata"

// if(tentativa_Usuario == usuario_Cadastrado && tentativa_Senha == senha_Cadastrada){
//     console.log("Login efetuado com sucesso")
// }else{
//     console.log("Usuário ou senha incorretos")
// }

// Exercício 7

// let contador = 0

// for(let soma = 0; soma <= 100; soma++){
//     contador += soma
//     console.log(contador)
// }

// Exercício 8

// let valor_real = 20
// let valor_dolar = 5
// let real_para_dolar = valor_real * valor_dolar

// console.log(real_para_dolar)

// Exercício 9

// let temperatura = 12

// if(temperatura >= 30){
//     console.log("Está muito quente!")
// }else if(temperatura >= 15 && temperatura< 30){
//     console.log("Clima agradável")
// }else{
//     console.log("Está frio!")
// }

// Exercício 10

// for(let i = 1; i <= 20; i++){
//     if((i % 3) == 0 && (i % 5) == 0){
//         console.log("FizzBuzz")
//     }else if((i % 3) == 0){
//         console.log("Fizz")
//     }else if((i % 5) == 0){
//         console.log("Buzz")
//     }else{
//         console.log(i)
//     }
// }

// Exercício 11

// let num1 = 2
// let num2 = 2

// if(num1 > num2){
//     console.log("O primeiro é maior")
// }else if(num1 < num2){
//     console.log("O segundo é maior")
// }else{
//     console.log("Os números são iguais")
// }

// Exercício 12

// let peso_kg = 62
// let altura_metros = 1.7
// let imc = peso_kg / (altura_metros**2)

// if(imc < 18.5){
//     console.log("Abaixo do peso")
// }else if(imc >= 18.5 && imc <= 24.9){
//     console.log("Peso normal")
// }else{
//     console.log("Acima do peso")
// }

// Exercício 13

// let ano = 2003;

// if ((ano % 4 == 0 && ano % 100 != 0) || ano % 400 == 0) {
//   console.log("É Bissexto");
// } else {
//   console.log("Não é Bissexto");
// }

// Exercício 14

// let senha_correta = 123
// let tentativa = 1

// while(tentativa <= senha_correta){

//     if(tentativa != senha_correta){
//         console.log("Senha incorreta")
//     }else{
//         console.log("Senha Correta")
//     }

//     tentativa ++
// }

// Exercício 15

// let num_multiplicado = 1
// for(let num_multiplicado = 1; num_multiplicado <= 5; num_multiplicado++){

//     console.log(`NÚMERO DA TABUADA A SER MULTIPLICADO ${num_multiplicado}`)

//     for(let num_multiplicador = 1; num_multiplicador <= 10; num_multiplicador++){
//         console.log(num_multiplicado * num_multiplicador)
//     }
// }

// Exercício 16

// let soma = 0
// let lista = []
// i = 0

// for(let num = 1; num <=50; num++){
//     lista.push(num)
//     soma += num

//     i++
//     console.log(lista)
//     console.log(soma)

// }
// console.log(soma / lista.length)

// console.log(Math.round(5.4))

// Exercício 17

// EM CENTIMETROS

// let ladoA = 10
// let ladoB = 11
// let ladoC = 12

// if(ladoA == ladoB && ladoB == ladoC && ladoC == ladoA){
//     console.log("Equilátero")
// }else if(ladoA == ladoB || ladoB == ladoC || ladoC == ladoA){
//     console.log("Isósceles")
// }else{
//     console.log("Escaleno")
// }

// Exercício 18

// let preço_produto = 500

// if(preço_produto > 500){
//     console.log(preço_produto - (preço_produto * 0.15))
// }else if(preço_produto >= 200 && preço_produto <= 500){
//     console.log(preço_produto - (preço_produto * 0.10))
// }else{
//     console.log(preço_produto)
// }

// Exercício 19

// numero_da_sorte = Math.random()
// numero_da_sorte = numero_da_sorte * 100
// numero_da_sorte = Math.round(numero_da_sorte)

// console.log(`O número da sorte é: ${numero_da_sorte}`)

// for(let num = 1; num <= 100; num++){
//     console.log(num)
//     if(num == numero_da_sorte){
//         console.log("você chegou ao número premiado")
//         break
//     }
// }

// Exercício 20

// for(let sequencia = 1; sequencia <= 30; sequencia++){
//     if(sequencia % 2 == 1){
//         console.log(sequencia)
//     }
// }