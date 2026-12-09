const botaoContato = document.getElementById("botao-contato");
const paragrafoContato = document.getElementById("contato");

botaoContato.addEventListener("click", () => {
    paragrafoContato.textContent = "E-mail: joaquimhabdala.assim@gmail.com";
    botaoContato.textContent = "Contato exibido";
});
const inputNota1 = document.getElementById("nota1");
const inputNota2 = document.getElementById("nota2");
const botaoCalcular = document.getElementById("botao-calcular");
const paragrafoResultado = document.getElementById("resultado-media");

botaoCalcular.addEventListener("click", () => {
    const nota1 = Number(inputNota1.value);
    const nota2 = Number(inputNota2.value);
    const media = (nota1 + nota2) / 2;

    let situacao = "";
    if (media >= 6) {
        situacao = "Aprovado";
    } else {
        situacao = "Reprovado";
    }

    paragrafoResultado.textContent = "Sua média é " + media + " - " + situacao;
});