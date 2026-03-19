// // Estrutura de Repetição
// /*

//     FOR
//     WHILE
//     DO WHILE
//     FOREACH
// */

// // FOR -> Usamos quando sabemos quantas vezes o código vai se repetir

// // Explicação: let i = 1; i <= 5; i++
// // let i = 1 -> criamos uma variável e chamamos ela de "i"
// // essa variável vai servir como o estado inicial da estrutura de repetição
// // conforme for repetindo, ela vai aumentando de valor
// // i <= 5 -> condição: essa condição vai definir o limite de repetições.
// // significa = "enquanto o valor de 'i' for menor ou igual a 5..."
// // i++ -> iterador: nesse caso, quando usamos o ++, quer dizer que estamos acrescentando +1 dentro do 1
// // i++ é a mesma coisa que i = i + 1

// for (let i = 1; i <= 5; i++) {
//     console.log("Olá mundo");
//     console.log("Valor de i: " + i);
// }

// // rodou 1° vez: i = 1
// // rodou 2° vez: i = 2
// // rodou 3° vez: i = 3
// // rodou 4° vez: i = 4
// // rodou 5° vez: i = 5
// // parou: i = 6



// // WHILE -> Execua o bloco de código enquando uma condição for verdadeira

// let contador = 1;

// while (contador <= 3) {
//     console.log("Repetindo...");
//     contador++; // contador = contador + 1
// }

// // contador é menor ou igual a 3? Sim
// // Repete
// // contador é menor ou igual a 3? Sim
// // Repete
// // contador é menor ou igual a 3? Sim
// // Repete
// // contador é menor ou igual a 3? Não
// // Para

// // Do While ->  Executa pelo menos uma veze antes da condição
// // executa, depois verifica a condição

// let numero = 5;

// do {
//     console.log("Executou pelo menos uma vez.");
// } 
// while (numero < 3); // false

// // --------------- // ---------------- //
// // A diferença entre o While e o Do While
// // O While só executa se a condição for verdadeira
// // O Do While executa pelo menos uma vez (mesmo se a condição for falsa) dps pergunta


// // while ( numero < 3) {
// //     console.log("Executou aqui");
// //     numero++;
// // }

// // FOREACH -> Usado para quando temos uma lista de elementos e queremos percorrer os elementos dessa lista
// // lista == (array)

// let nomes = ["Maria Eduarda", "Kauê", "Lailon"];

// // forEach - Para Cada
// nomes.forEach(function (nome) { // nome é a variável que vai receber cada elemento da lista, poderia ser qualquer coisa
//     console.log("Nome: ", nome);
//     // console.log(nome[1]);
// });

// // pega a lista de nomes e para cada nome, imprima o nome


// // FOREACH simplificado -> Arrow Function

// let nomes = ["Maria Eduarda", "Kauê", "Lailon"];

// nomes.forEach(nome => {
//     console.log(nome);
// });


// // Sistema de Intervalo definido pelo usuário


// let inicio = Number(prompt("Digite o número inicial: "));
// let fim = Number(prompt("Digite o número final: "));

// for (let i = inicio; i <= fim; i+=2) {
//     console.log(i);
// }


// // ++ -> soma 1
// // -- -> subtrai 1
// // += -> soma o valor que está do lado
// // -= -> subtrai o valor que está do lado


// // Contagem pulando os números
// for(let i = 0; i <= 10; i+=2) {
//     console.log(i);
// }


// // While com condição para sair do sistema

// let valor = "";

// while (valor != "sair") {
//     valor = prompt("Digite algo ou 'sair' para fechar: ");
//     console.log("Você digitou: ", valor);
// }


// // contador com regra
// let limite = Number(prompt("Mostrar números maiores que: "));

// for (let i = 1; i <= 10; i++) {
//     if(i > limite) {
//         console.log(i);
//     }
// }


// // Percorrendo um Array usando For
// let cores = ["Azul", "Verde", "Vermelho"];
// // tamanho = 3
// // posição (indice) começa em zero - vai de 0 a 2

// // length -> tamanho (pega o tamanho do array(lista))

// for (let i = 0; i < cores.length; i++) {
//     console.log("Posição da cor: " + i + " - " + cores[i]);
// }
// // i -> imprime número
// // cores[i] -> imprime a cor da posição


// // Condição dentro do ForEach

// let numeros = [3, 7, 10, 15]

// numeros.forEach(num => {
//     if(num > 8) {
//         console.log("Maior que 8: ", num);
//     }
// });