// esqueceu.js
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('esqueciForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const emailInput = document.getElementById('emailRecuperar');
    const email = emailInput ? emailInput.value.trim() : '';

    if (!email) {
      alert('Por favor, digite seu e-mail.');
      return;
    }

    try {
      const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
      const usuarioExiste = usuarios.find(u => u.email === email);

      if (usuarioExiste) {
        alert(`Um link de redefinição foi enviado para: ${email}`);
      } else {
        alert(`Se esse e-mail estiver cadastrado, um link de redefinição será enviado para: ${email}`);
      }
    } catch (err) {
      alert(`Se esse e-mail estiver cadastrado, um link de redefinição será enviado para: ${email}`);
    }

    // redireciona de volta ao login
    window.location.href = 'login.html';
  });
});
