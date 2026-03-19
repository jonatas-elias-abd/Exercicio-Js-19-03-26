console.log(`
    
    Exercício 1
    
    `);
    
for (
    let i = 1;
    i <= 10;
    i++
)   {
    console.log("Valor de i: " + i);
}


console.log(`
    
    Exercício 2
    
    `);
let numero = Number(prompt("Digite um número para ver a tabuada: "));

for (
    let i = 1;
    i <= 10;
    i++
)   {
    console.log(numero + " x " + i + " = " + (numero * i));
}

console.log(`
    
    Exercício 3
    
    `);
let N = Number(prompt("Digite um número: "));
let soma = 0;

for (
    let i = 1;
    i <= N;
    i++
)   {
    soma += i;
}

console.log("Resultado: " + soma);


console.log(`
    
    Exercício 4
    
    `);
for (let i = 1;
    i <= 50;
    i++
)   {
    if (i % 2 === 0) {
        console.log(i);
    }
}


console.log(`
    
    Exercício 5
    
    `);
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let palpite = 0;

while (palpite != numeroSecreto) {
    palpite = Number(prompt("Adivinhe o número (1 a 100): "));

    if (palpite > numeroSecreto) {
        console.log(`Você escolheu: ${palpite}, mas o número que você escolheu é MAIOR!`);
    } else if (palpite < numeroSecreto) {
        console.log(`Você escolheu: ${palpite}, mas o número que você escolheu é MENOR!`);
    } else {
        console.log(`Parabéns! Você acertou! O número era: ${numeroSecreto}`);
    }
}