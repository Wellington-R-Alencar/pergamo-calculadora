// ============================================
// calculo.js — Lógica de cálculo DIFAL/ICMS
// ============================================

/**
 * Formata um número como moeda BRL.
 * @param {number} valor
 * @returns {string}
 */
function formatarMoeda(valor) {
  return 'R$ ' + valor.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * Formata um número como percentual.
 * @param {number} valor
 * @returns {string}
 */
function formatarPorcentagem(valor) {
  return valor.toFixed(2).replace('.', ',') + '%';
}

/**
 * Realiza o cálculo de ICMS/DIFAL e atualiza a UI.
 */
function calcular() {
  const valor  = parseFloat(document.getElementById('valor').value);
  const orig   = document.getElementById('uf_origem').value;
  const dest   = document.getElementById('uf_destino').value;
  const tipo   = document.getElementById('tipo').value;
  const box    = document.getElementById('result-box');

  if (!valor || valor <= 0 || orig === dest) {
    box.classList.add('hidden');
    return;
  }

  const aliqInterna  = ALIQUOTAS_INTERNAS[orig]  || 17;
  const aliqDestino  = ALIQUOTAS_INTERNAS[dest]  || 17;
  const aliqInter    = getAliquotaInterestadual(orig, dest);

  const icmsInterno  = valor * (aliqInterna / 100);
  const icmsInter    = valor * (aliqInter   / 100);
  const difal        = Math.max(0, valor * ((aliqDestino - aliqInter) / 100));

  // Linha superior (comum a B2B e B2C)
  document.getElementById('lbl-interno').textContent =
    `ICMS interno ${orig} (${formatarPorcentagem(aliqInterna)})`;
  document.getElementById('res-interno').textContent = formatarMoeda(icmsInterno);
  document.getElementById('res-aliq').textContent    = formatarPorcentagem(aliqInter);
  document.getElementById('res-inter').textContent   = formatarMoeda(icmsInter);

  if (tipo === 'pj') {
    renderizarB2B({ orig, dest, difal, icmsInter, valor });
  } else {
    renderizarB2C({ orig, dest, difal, icmsInter });
  }

  box.classList.remove('hidden');
}

function renderizarB2B({ orig, dest, difal, icmsInter, valor }) {
  document.getElementById('bloco-pj').classList.remove('hidden');
  document.getElementById('bloco-pf').classList.add('hidden');
  document.getElementById('result-title').textContent = 'Resultado — B2B (contribuinte)';

  document.getElementById('lbl-difal').textContent =
    `DIFAL (${orig} → ${dest})`;
  document.getElementById('res-difal').textContent =
    difal > 0 ? formatarMoeda(difal) : 'Não há DIFAL';
  document.getElementById('res-total').textContent =
    formatarMoeda(icmsInter + difal);
  document.getElementById('res-base').textContent =
    formatarMoeda(valor); // TODO: ajustar se usar base "por dentro"
}

function renderizarB2C({ orig, dest, difal, icmsInter }) {
  document.getElementById('bloco-pj').classList.add('hidden');
  document.getElementById('bloco-pf').classList.remove('hidden');
  document.getElementById('result-title').textContent =
    'Resultado — B2C (pessoa física / não contribuinte)';

  // Partilha EC 87/2015: 60% destino / 40% origem (após 2019)
  const PCT_DESTINO = 60;
  const PCT_ORIGEM  = 40;
  const difalDest   = difal * (PCT_DESTINO / 100);
  const difalOrig   = difal * (PCT_ORIGEM  / 100);

  document.getElementById('res-difal-pf').textContent =
    difal > 0 ? formatarMoeda(difal) : 'Não há DIFAL';
  document.getElementById('res-total-pf').textContent =
    formatarMoeda(icmsInter + difal);

  document.getElementById('res-partilha-orig').textContent =
    difal > 0 ? `${formatarMoeda(difalOrig)} (${PCT_ORIGEM}%)` : '—';
  document.getElementById('res-partilha-dest').textContent =
    difal > 0 ? `${formatarMoeda(difalDest)} (${PCT_DESTINO}%)` : '—';
  document.getElementById('res-pct-partilha').textContent =
    `${PCT_DESTINO}% para ${dest}`;
}
