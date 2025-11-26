document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const senha = document.getElementById('senha').value;

  const usuarioCadastrado = JSON.parse(localStorage.getItem('usuario'));

  if (!usuarioCadastrado) {
    alert('Nenhum usuário cadastrado. Faça seu cadastro primeiro.');
    return;
  }

  if (email === usuarioCadastrado.email && senha === usuarioCadastrado.senha) {
    window.location.href = 'sucesso.html';
  } else {
    alert('E-mail ou senha incorretos!');
  }
});
