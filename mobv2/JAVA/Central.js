const form = document.getElementById('formDenuncia');
const itensDiv = document.getElementById('itens');
let denuncias = JSON.parse(localStorage.getItem('denuncias')) || [];

function atualizarLista() {
  itensDiv.innerHTML = '';
  denuncias.forEach((d) => {
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `
      <strong>${d.tipo}</strong><br>
      <em>${d.local}</em><br>
      ${d.descricao}<br>
      <small>Enviado por: ${d.nome || 'Anônimo'}</small>
    `;
    itensDiv.appendChild(div);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nova = {
    nome: form.nome.value,
    local: form.local.value,
    tipo: form.tipo.value,
    descricao: form.descricao.value
  };
  denuncias.push(nova);
  localStorage.setItem('denuncias', JSON.stringify(denuncias));
  form.reset();
  atualizarLista();
  alert('Denúncia enviada com sucesso!');
});

atualizarLista();

