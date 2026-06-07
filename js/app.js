// ============================================
// app.js — Inicialização, validação e navegação
// ============================================

// ── Popula os selects de UF ──────────────────
function populaSelects() {
  const selOrig = document.getElementById('uf_origem');
  const selDest = document.getElementById('uf_destino');

  ESTADOS.forEach(([uf, nome]) => {
    const labelOrig = document.createElement('option');
    labelOrig.value = uf;
    labelOrig.textContent = `${uf} – ${nome}`;
    if (uf === 'MT') labelOrig.selected = true;
    selOrig.appendChild(labelOrig);

    const labelDest = document.createElement('option');
    labelDest.value = uf;
    labelDest.textContent = `${uf} – ${nome}`;
    if (uf === 'SP') labelDest.selected = true;
    selDest.appendChild(labelDest);
  });
}

// ── Validação do formulário de captura ───────
function validarFormulario() {
  const campos = {
    nome:  { el: document.getElementById('nome'),  err: document.getElementById('err-nome'),  ok: v => v.trim().length > 0 },
    email: { el: document.getElementById('email'), err: document.getElementById('err-email'), ok: v => /^[^@]+@[^@]+\.[^@]+$/.test(v) },
    cel:   { el: document.getElementById('cel'),   err: document.getElementById('err-cel'),   ok: v => v.replace(/\D/g,'').length >= 10 },
    cpf:   { el: document.getElementById('cpf'),   err: document.getElementById('err-cpf'),   ok: v => v.replace(/\D/g,'').length === 11 },
  };

  let valido = true;
  for (const { el, err, ok } of Object.values(campos)) {
    const passou = ok(el.value);
    err.classList.toggle('visible', !passou);
    if (!passou) valido = false;
  }
  return valido;
}

/**
 * Coleta os dados do formulário para uso futuro
 * (salvar em planilha, banco de dados, webhook, etc.)
 * @returns {Object}
 */
function coletarDados() {
  return {
    nome:  document.getElementById('nome').value.trim(),
    email: document.getElementById('email').value.trim(),
    cel:   document.getElementById('cel').value.trim(),
    cpf:   document.getElementById('cpf').value.trim(),
    cnpj:  document.getElementById('cnpj').value.trim(),
    data:  new Date().toISOString(),
  };
}

// ── Navegação entre etapas ───────────────────
function irParaCalculadora() {
  if (!validarFormulario()) return;

  const dados = coletarDados();
  // TODO: enviar dados para o destino escolhido pelo cliente
  // Opções: salvarEmPlanilha(dados) | salvarNoBancoDeDados(dados) | enviarWebhook(dados)
  console.log('Dados capturados:', dados);

  document.getElementById('form-section').classList.add('hidden');
  document.getElementById('calc-section').classList.remove('hidden');

  // Atualiza indicador de etapas
  const dot1 = document.getElementById('dot1');
  dot1.classList.remove('active');
  dot1.classList.add('done');
  dot1.innerHTML = '<i class="ti ti-check"></i>';
  document.getElementById('dot2').classList.add('active');

  calcular();
}

function voltarParaFormulario() {
  document.getElementById('calc-section').classList.add('hidden');
  document.getElementById('form-section').classList.remove('hidden');

  const dot1 = document.getElementById('dot1');
  dot1.classList.add('active');
  dot1.classList.remove('done');
  dot1.textContent = '1';
  document.getElementById('dot2').classList.remove('active');
}

// ── Inicialização ────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  aplicarMascaras();
  populaSelects();

  document.getElementById('btn-acessar').addEventListener('click', irParaCalculadora);
  document.getElementById('btn-voltar').addEventListener('click', voltarParaFormulario);

  document.getElementById('valor').addEventListener('input', calcular);
  document.getElementById('uf_origem').addEventListener('change', calcular);
  document.getElementById('uf_destino').addEventListener('change', calcular);
  document.getElementById('tipo').addEventListener('change', calcular);
});
