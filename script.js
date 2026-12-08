const botaoContato = document.getElementById("botao-contato");
const paragrafoContato = document.getElementById("contato");

botaoContato.addEventListener("click", () => {
    paragrafoContato.textContent = "E-mail: joaquimhabdala.assim@gmail.com";
    botaoContato.textContent = "Contato exibido";
});
