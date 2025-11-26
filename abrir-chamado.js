function voltarLogin() {
  window.location.href = "login.html";
}

// Seleção dos botões de categoria
const categoriaBtns = document.querySelectorAll(".categoria-btn");
const outrosCampo = document.getElementById("outrosCampo");
const outraCategoriaInput = document.getElementById("outraCategoria");
const categoriaHidden = document.getElementById("categoria");

// Campo "Outros" escondido inicialmente
outrosCampo.classList.add("hidden");

categoriaBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoriaBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const valor = btn.dataset.value;

    if (valor === "Outros") {
      outrosCampo.classList.remove("hidden");
      categoriaHidden.value = "";
      outraCategoriaInput.focus();
    } else {
      outrosCampo.classList.add("hidden");
      categoriaHidden.value = valor;
    }
  });
});

outraCategoriaInput.addEventListener("input", () => {
  categoriaHidden.value = outraCategoriaInput.value.trim();
});

document
  .getElementById("formChamado")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const categoria = categoriaHidden.value.trim();
    const descricao = document.getElementById("descricao").value.trim();

    if (!categoria) {
      alert("Por favor, selecione ou digite uma categoria.");
      return;
    }

    // Gera número de protocolo
    const protocolo =
      Math.floor(Math.random() * 9000 + 1000) +
      "-" +
      Math.floor(Math.random() * 900000 + 100000) +
      "-" +
      Math.floor(Math.random() * 9000 + 1000);

    // Cria objeto do chamado
    const novoChamado = {
      protocolo,
      data: new Date().toLocaleDateString(),
      titulo,
      categoria,
      status: "🟡", // Pendente por padrão
      tecnico: "—", // sem técnico ainda
    };

    // Salva no localStorage
    const chamadosExistentes =
      JSON.parse(localStorage.getItem("chamados")) || [];
    chamadosExistentes.unshift(novoChamado);
    localStorage.setItem("chamados", JSON.stringify(chamadosExistentes));

    // Mostra mensagem e redireciona
    alert(
      `Chamado salvo com sucesso!\n\nProtocolo: ${protocolo}\nTítulo: ${titulo}`
    );

    window.location.href = "seus-chamados.html";
  });

// === MENU MODAL ===
function abrirMenu() {
  const menu = document.getElementById("menuModal");
  menu.style.display = "flex";
  const closeBtn = menu.querySelector(".close-btn");
  if (closeBtn) closeBtn.style.display = "none";
}

function fecharMenu() {
  const menu = document.getElementById("menuModal");
  menu.style.display = "none";
  const closeBtn = menu.querySelector(".close-btn");
  if (closeBtn) closeBtn.style.display = "block";
}

window.onclick = function (event) {
  const modal = document.getElementById("menuModal");
  if (event.target === modal) {
    fecharMenu();
  }
};

function irParaChamados() {
  window.location.href = "seus-chamados.html";
}
