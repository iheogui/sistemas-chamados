// adm.js — lógica do ADM (integra com localStorage.chamados, chamadosAndamento, chamadosConcluidos)

const conteudo = document.getElementById('conteudo');
const modal = document.getElementById('modal');
let chamadoSelecionado = null;

// garante chaves no localStorage para dev/testing (não sobrescreve se já existirem)
if (!localStorage.getItem('chamados')) {
  localStorage.setItem('chamados', JSON.stringify([]));
}
if (!localStorage.getItem('chamadosAndamento')) {
  localStorage.setItem('chamadosAndamento', JSON.stringify([]));
}
if (!localStorage.getItem('chamadosConcluidos')) {
  localStorage.setItem('chamadosConcluidos', JSON.stringify([]));
}

// mostra as telas
function mostrarTela(opcao) {
  document.querySelectorAll('.sidebar button').forEach(btn => btn.classList.remove('active'));
  if (event && event.target) event.target.classList.add('active');
  conteudo.innerHTML = '';

  if (opcao === 'chamados') exibirChamadosAbertos();
  else if (opcao === 'andamento') exibirChamadosAndamento();
  else if (opcao === 'concluidos') exibirChamadosConcluidos();
  else if (opcao === 'funcionarios') {
    conteudo.innerHTML = `<h2>👨‍🔧 Funcionários</h2>
      <div style="width:90%;max-width:420px;margin-top:12px;">
        <div class="card-chamado" style="cursor:default">
          <div class="card-info"><strong>Kelvin</strong><div style="font-size:13px;color:#555">Técnico</div></div>
        </div>
        <div class="card-chamado" style="cursor:default">
          <div class="card-info"><strong>Rafael</strong><div style="font-size:13px;color:#555">Técnico</div></div>
        </div>
      </div>`;
  } else {
    conteudo.innerHTML = `<h2>${event ? event.target.textContent : ''}</h2>`;
  }
}

// ===== Chamados em aberto (vêm de localStorage.chamados)
// critério: chamados com tecnico vazio / '-' / status '🟡' ou sem prioridade
function exibirChamadosAbertos() {
  const todos = JSON.parse(localStorage.getItem('chamados')) || [];
  const abertos = todos.filter(c => {
    // considerar abertos: sem tecnico definido ou status pendente
    const t = (c.tecnico || '').trim();
    const isPendente = !t || t === '-' || c.status === '🟡' || !c.prioridade;
    return isPendente;
  });

  conteudo.innerHTML = `<h2>📂 Chamados em Aberto</h2><p style="color:#666;margin-bottom:12px"></p>`;
  if (abertos.length === 0) {
    conteudo.innerHTML += `<p style="color:#666">Nenhum chamado em aberto.</p>`;
    return;
  }

  abertos.forEach(chamado => {
    const card = document.createElement('div');
    card.className = 'card-chamado';
    card.innerHTML = `
      <div class="card-info">
        <strong>Protocolo:</strong> ${chamado.protocolo}<br>
        <strong>Usuário:</strong> ${chamado.usuario || '-'}<br>
        <strong>Título:</strong> ${(chamado.titulo||'').toUpperCase()}
      </div>
      <div class="card-actions">
        <button class="btn-open">Abrir</button>
      </div>
    `;
    card.querySelector('.btn-open').addEventListener('click', (e) => {
      e.stopPropagation();
      abrirModal(chamado);
    });
    // também abrir ao clicar no card inteiro
    card.addEventListener('click', () => abrirModal(chamado));
    conteudo.appendChild(card);
  });
}

// abre modal para o chamado selecionado
function abrirModal(chamado) {
  chamadoSelecionado = chamado;
  // set defaults in selects
  const prioridadeEl = document.getElementById('prioridade');
  const tecnicoEl = document.getElementById('tecnico');
  prioridadeEl.value = chamado.prioridade || 'Média';
  tecnicoEl.value = chamado.tecnico && chamado.tecnico !== '—' ? chamado.tecnico : 'Kelvin';
  modal.style.display = 'flex';
}

// fechar modal
function fecharModal() {
  modal.style.display = 'none';
  chamadoSelecionado = null;
}

// concluir definição => mover para andamento e atualizar localStorage.chamados
function concluirDefinicao() {
  if (!chamadoSelecionado) return alert('Nenhum chamado selecionado.');
  const prioridade = document.getElementById('prioridade').value;
  const tecnico = document.getElementById('tecnico').value;

  // remover de 'chamados' e atualizar
  let todos = JSON.parse(localStorage.getItem('chamados')) || [];
  // atualizar o item original se existir
  todos = todos.map(c => {
    if (c.protocolo === chamadoSelecionado.protocolo) {
      return { ...c, prioridade, tecnico, status: '⚫', tooltip: 'EM ABERTO' };
    }
    return c;
  });
  localStorage.setItem('chamados', JSON.stringify(todos));

  // adicionar em chamadosAndamento
  const andamento = JSON.parse(localStorage.getItem('chamadosAndamento')) || [];
  // garantir que não duplique: filtrar antes
  const semDuplicata = andamento.filter(c => c.protocolo !== chamadoSelecionado.protocolo);
  semDuplicata.unshift({ ...chamadoSelecionado, prioridade, tecnico, status: '⚫', tooltip: 'EM ABERTO' });
  localStorage.setItem('chamadosAndamento', JSON.stringify(semDuplicata));

  fecharModal();
  mostrarTela('chamados'); // volta à lista (atualizada)
}

// === Em andamento ===
function exibirChamadosAndamento() {
  const andamento = JSON.parse(localStorage.getItem('chamadosAndamento')) || [];
  conteudo.innerHTML = `<h2>🚧 Chamados em Andamento</h2><p style="color:#666;margin-bottom:12px"></p>`;
  if (andamento.length === 0) {
    conteudo.innerHTML += `<p style="color:#666">Nenhum chamado em andamento.</p>`;
    return;
  }

  andamento.forEach(chamado => {
    const card = document.createElement('div');
    card.className = 'card-chamado';
    card.innerHTML = `
      <div class="card-info">
        <strong>Protocolo:</strong> ${chamado.protocolo}<br>
        <strong>Usuário:</strong> ${chamado.usuario || '-'}<br>
        <strong>Título:</strong> ${(chamado.titulo||'').toUpperCase()}<br>
        <strong>Prioridade:</strong> ${chamado.prioridade || '-'} &nbsp; <strong>Técnico:</strong> ${chamado.tecnico || '-'}
      </div>
      <div class="card-actions">
        <button onclick="marcarConcluido('${chamado.protocolo}')">Marcar como concluído</button>
      </div>
    `;
    conteudo.appendChild(card);
  });
}

// marcar como concluído (admin)
function marcarConcluido(protocolo) {
  if (!confirm('Marcar o chamado ' + protocolo + ' como CONCLUÍDO?')) return;
  let andamento = JSON.parse(localStorage.getItem('chamadosAndamento')) || [];
  let concluidos = JSON.parse(localStorage.getItem('chamadosConcluidos')) || [];
  let todos = JSON.parse(localStorage.getItem('chamados')) || [];

  const chamado = andamento.find(c => c.protocolo === protocolo);
  if (!chamado) return alert('Chamado não encontrado.');

  const atualizado = { ...chamado, status: '🟢', tooltip: 'CONCLUIDO' };

  // mover
  concluidos.unshift(atualizado);
  andamento = andamento.filter(c => c.protocolo !== protocolo);

  // atualizar 'chamados' principal quando existir item -> set status/tooltip/tecnico
  todos = todos.map(c => c.protocolo === protocolo ? { ...c, status: '🟢', tooltip: 'CONCLUIDO', prioridade: atualizado.prioridade, tecnico: atualizado.tecnico } : c);

  localStorage.setItem('chamadosAndamento', JSON.stringify(andamento));
  localStorage.setItem('chamadosConcluidos', JSON.stringify(concluidos));
  localStorage.setItem('chamados', JSON.stringify(todos));

  mostrarTela('andamento');
}

// === Concluídos ===
function exibirChamadosConcluidos() {
  const concluidos = JSON.parse(localStorage.getItem('chamadosConcluidos')) || [];
  conteudo.innerHTML = `<h2>✅ Chamados Concluídos</h2><p style="color:#666;margin-bottom:12px"></p>`;
  if (concluidos.length === 0) {
    conteudo.innerHTML += `<p style="color:#666">Nenhum chamado concluído.</p>`;
    return;
  }

  concluidos.forEach(chamado => {
    const card = document.createElement('div');
    card.className = 'card-chamado';
    card.innerHTML = `
      <div class="card-info">
        <strong>Protocolo:</strong> ${chamado.protocolo}<br>
        <strong>Usuário:</strong> ${chamado.usuario || '-'}<br>
        <strong>Título:</strong> ${(chamado.titulo||'').toUpperCase()}<br>
        <strong>Prioridade:</strong> ${chamado.prioridade || '-'} &nbsp; <strong>Técnico:</strong> ${chamado.tecnico || '-'}
      </div>
      <div class="card-actions">
        <button onclick="excluirChamado('${chamado.protocolo}')">Excluir</button>
      </div>
    `;
    conteudo.appendChild(card);
  });
}

// excluir chamado (da lista de concluídos e também do storage principal)
function excluirChamado(protocolo) {
  if (!confirm('Excluir permanentemente o chamado ' + protocolo + ' ?')) return;
  let concluidos = JSON.parse(localStorage.getItem('chamadosConcluidos')) || [];
  concluidos = concluidos.filter(c => c.protocolo !== protocolo);
  localStorage.setItem('chamadosConcluidos', JSON.stringify(concluidos));

  // remover de chamadosAndamento e chamados também por segurança
  let andamento = JSON.parse(localStorage.getItem('chamadosAndamento')) || [];
  andamento = andamento.filter(c => c.protocolo !== protocolo);
  localStorage.setItem('chamadosAndamento', JSON.stringify(andamento));

  let todos = JSON.parse(localStorage.getItem('chamados')) || [];
  todos = todos.filter(c => c.protocolo !== protocolo);
  localStorage.setItem('chamados', JSON.stringify(todos));

  mostrarTela('concluidos');
}

// fechar modal ao clicar fora
window.onclick = function(e) {
  if (e.target === modal) modal.style.display = 'none';
};

// on load: deixar tela inicial (você pode ajustar)
document.addEventListener('DOMContentLoaded', () => {
  mostrarTela('chamados'); // por padrão abro 'Chamados em Aberto'
});
