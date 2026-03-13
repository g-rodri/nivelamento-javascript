console.log("Olá, mundo! Este é um script JavaScript.");

var nome = "João"; // Funciona, mas não é recomendado

let idade = 25;
// idade = 26; // Permitido

const PI = 3.1415;
// PI = 3; // ❌ Erro! Não é permitido

let mensagem = "Olá, mundo!";
let nome = 'Carlos';
let frase = `Bem-vindo, ${nome}!`; // Template literal

//Inteiros e decimais compartilham o mesmo tipo.
//let idade = 25;
//let preco = 19.99;
//let negativo = -8;

let logado = true;
let maior = 18 > 20; // false

let carrinho = null; // Definido pelo programador

let endereco; // JavaScript define como undefined automaticamente

//NULL exmplos:

let usuarioLogado = null; // Nenhum usuário está logado no momento
// Depois que o usuário faz login, atribuimos um valor:
usuarioLogado = "João";
console.log(usuarioLogado); // Saída: "João"

let carrinhoCompras = null; // O carrinho inicia sem produtos
// Depois, quando o usuário adiciona um item:
carrinhoCompras = ["Notebook", "Mouse"];
console.log(carrinhoCompras); // Saída: ["Notebook", "Mouse"]

//UNDEFINED

let nomeUsuario;
console.log(nomeUsuario); // Saída: undefined

let pessoa = { nome: "Carlos" };
console.log(pessoa.idade); // Saída: undefined (pois 'idade' não foi definida)

//ARRAYS E OBJETOS:

let frutas = ["Maçã", "Banana", "Laranja"];
console.log(frutas[0]); // "Maçã"
console.log(frutas.length); // 3
frutas.push("Uva"); // Adiciona ao fim

//let pessoa = { 
//  nome: "Carlos", 
//  idade: 30,
//  ativo: true
//};
console.log(pessoa.nome); // "Carlos"
console.log(pessoa["idade"]); // 30 (notação alternativa)

// CONDICIONAIS

let hora = 14;
if (hora < 12) {
  console.log("Bom dia!");
} else if (hora < 18) {
  console.log("Boa tarde!");
} else {
  console.log("Boa noite!");
}

//SWITCH

let cor = "azul";
switch (cor) {
  case "vermelho":
    console.log("A cor escolhida foi vermelho.");
    break;
  case "azul":
    console.log("A cor escolhida foi azul.");
    break;
  default:
    console.log("Cor não reconhecida.");
}

// FOR:

for (let i = 0; i < 5; i++) {
  console.log("Contador:", i);
}

// while:

for (let i = 0; i < 5; i++) {
  console.log("Contador:", i);
}

//funções

function saudacao(nome) {
  return "Olá, " + nome + "!";
}
console.log(saudacao("Maria"));

// arrow function:

const dobro = (numero) => numero * 2;
console.log(dobro(5));

// variaveis:

let global = "Sou global";
function testarEscopo() {
  let local = "Sou local";
  console.log(global);
  console.log(local);
}
testarEscopo();
console.log(global);
// console.log(local); // Erro

// callback:

function processar(callback) {
  console.log("Processando...");
  callback();
}
processar(() => console.log("Finalizado!"));

//função assincrona:

async function pegarDados() {
  return "Dados recebidos!";
}
pegarDados().then(console.log);