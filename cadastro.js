document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('cadastroForm');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const sobrenome = document.getElementById('sobrenome').value.trim();
    const celular = document.getElementById('celular').value.trim();
    const cpf = document.getElementById('cpf').value.trim();
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value.trim();
    const confirmarSenha = document.getElementById('confirmarSenha').value.trim();

    if (!nome || !sobrenome || !celular || !cpf || !email || !senha || !confirmarSenha) {
      alert('Por favor, preencha todos os campos.');
      return;
    }

    if (senha !== confirmarSenha) {
      alert('As senhas não coincidem.');
      return;
    }

    // Validação simples de CPF (apenas tamanho e formatação)
    const cpfLimpo = cpf.replace(/\D/g, '');
    if (cpfLimpo.length !== 11) {
      alert('CPF inválido.');
      return;
    }

    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

    if (usuarios.some(u => u.email === email)) {
      alert('E-mail já cadastrado.');
      return;
    }

    const novoUsuario = {
      nome,
      sobrenome,
      celular,
      cpf,
      email,
      senha,
      createdAt: new Date().toISOString()
    };

    usuarios.push(novoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    // Redireciona direto para login sem mensagem
    window.location.href = 'login.html';
  });

  // Máscara de celular
  document.getElementById('celular').addEventListener('input', e => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    e.target.value = v.length > 6
      ? `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`
      : v.length > 2
      ? `(${v.slice(0, 2)}) ${v.slice(2)}`
      : v;
  });

  // Máscara de CPF
  document.getElementById('cpf').addEventListener('input', e => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    e.target.value = v
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  });
});
