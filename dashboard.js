const usuario = localStorage.getItem("usuarioLogado");

if (usuario === null) {
    window.location.href = "login.html";
} else {
    document.getElementById("boasVindas").textContent = "Bem-vindo, " + usuario + "!";
}

const alunos = JSON.parse(localStorage.getItem("alunos")) || [];
document.getElementById("totalAlunos").textContent = alunos.length;

document.getElementById("btnSair").addEventListener("click", function() {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "login.html";
});
