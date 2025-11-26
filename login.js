// login.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const registerBtn = document.getElementById("registerBtn");
  const forgotBtn = document.getElementById("forgotBtn");

  // Botão cadastrar-se
  registerBtn.addEventListener("click", () => {
    window.location.href = "cadastro.html";
  });

  // Botão esqueci a senha
  forgotBtn.addEventListener("click", () => {
    window.location.href = "esqueceu.html";
  });

  // Login
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("password").value.trim();

    // LOGIN ADMIN / ANALISTA
    if (email === "spiderwintech@gmail.com" && senha === "123Spider") {
      localStorage.setItem("usuarioLogado", JSON.stringify({
        tipo: "admin",
        email: email
      }));
      window.location.href = "adm.html";
      return;
    }

    // LOGIN ANALISTA
    if (email === "spiderwintech@gmail.com" && senha === "123Adm") {
      localStorage.setItem("usuarioLogado", JSON.stringify({
        tipo: "analista",
        email: email
      }));
      window.location.href = "adm.html";
      return;
    }

    // LOGIN USUÁRIO NORMAL
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const usuarioEncontrado = usuarios.find(
      (u) => u.email === email && u.senha === senha
    );

    if (usuarioEncontrado) {
      alert("Login efetuado com sucesso!");
      localStorage.setItem("usuarioLogado", JSON.stringify({
        tipo: "usuario",
        nome: `${usuarioEncontrado.nome} ${usuarioEncontrado.sobrenome}`,
        email: usuarioEncontrado.email
      }));
      window.location.href = "abrir-chamado.html";
    } else {
      alert("E-mail ou senha incorretos!");
    }
  });
});
