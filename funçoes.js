const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let number1 = 0;
let number2 = 0;
let resultado = 0;
let operacao = "";

function primeiraPergunta() {
  rl.question("Digite o primeiro numero: ", (num) => {
    number1 = Number(num);
    segundaPergunta();
  });
}

function segundaPergunta() {
  rl.question(
    `O primeiro numero foi ${number1}, digite o segundo numero: `,
    (num2) => {
      number2 = Number(num2);
      operaçãoCal();
    }
  );
}

function operaçãoCal() {
  rl.question("Escolha a operação (+, -, x, /): ", (op) => {
    operacao = op.toLocaleLowerCase();
    calculadora();
  });
}

function calculadora() {
  if (operacao === "+") {
    resultado = number1 + number2;
  } else if (operacao === "-") {
    resultado = number1 - number2;
  } else if (operacao === "x") {
    resultado = number1 * number2;
  } else if (operacao === "/") {
    resultado = number1 / number2;
  }

  console.log(`${number1} ${operacao} ${number2} = ${resultado}`);
  rl.close();
}

primeiraPergunta();
