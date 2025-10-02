let n1 = parseInt(prompt("digite o valor 1: "));
let n2 = parseInt(prompt("digite o valor 2: "));
let resposta = n1*n2;

document.getElementById("saida").inneHtML =`
A multiplicação dos numeros: ${n1} X ${n2} = ${resposta}
`;