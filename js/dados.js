// ============================================
// dados.js — Alíquotas e lista de estados
// ============================================

const ALIQUOTAS_INTERNAS = {
  AC: 17,   AL: 17,   AM: 20,   AP: 18,
  BA: 20.5, CE: 20,   DF: 20,   ES: 17,
  GO: 17,   MA: 22,   MG: 18,   MS: 17,
  MT: 17,   PA: 19,   PB: 20,   PE: 20.5,
  PI: 21,   PR: 19.5, RJ: 22,   RN: 18,
  RO: 17.5, RR: 17,   RS: 17,   SC: 17,
  SE: 19,   SP: 18,   TO: 20,
};

const ESTADOS = [
  ['AC', 'Acre'],
  ['AL', 'Alagoas'],
  ['AM', 'Amazonas'],
  ['AP', 'Amapá'],
  ['BA', 'Bahia'],
  ['CE', 'Ceará'],
  ['DF', 'Distrito Federal'],
  ['ES', 'Espírito Santo'],
  ['GO', 'Goiás'],
  ['MA', 'Maranhão'],
  ['MG', 'Minas Gerais'],
  ['MS', 'Mato Grosso do Sul'],
  ['MT', 'Mato Grosso'],
  ['PA', 'Pará'],
  ['PB', 'Paraíba'],
  ['PE', 'Pernambuco'],
  ['PI', 'Piauí'],
  ['PR', 'Paraná'],
  ['RJ', 'Rio de Janeiro'],
  ['RN', 'Rio Grande do Norte'],
  ['RO', 'Rondônia'],
  ['RR', 'Roraima'],
  ['RS', 'Rio Grande do Sul'],
  ['SC', 'Santa Catarina'],
  ['SE', 'Sergipe'],
  ['SP', 'São Paulo'],
  ['TO', 'Tocantins'],
];

// Regiões para cálculo da alíquota interestadual
const REGIOES = {
  norte:    ['AM', 'PA', 'RR', 'AP', 'RO', 'AC', 'TO'],
  nordeste: ['MA', 'PI', 'CE', 'RN', 'PB', 'PE', 'AL', 'SE', 'BA'],
  co:       ['DF', 'GO', 'MT', 'MS'],
  sul:      ['RS', 'SC', 'PR'],
  sudeste:  ['SP', 'MG', 'RJ', 'ES'],
};

/**
 * Retorna a alíquota interestadual entre dois estados (7% ou 12%).
 * Regra: origem Sul/Sudeste → destino N/NE/CO = 7%; demais = 12%.
 */
function getAliquotaInterestadual(orig, dest) {
  function regiao(uf) {
    for (const [r, ufs] of Object.entries(REGIOES)) {
      if (ufs.includes(uf)) return r;
    }
    return null;
  }
  const ro = regiao(orig);
  const rd = regiao(dest);
  if ((ro === 'sul' || ro === 'sudeste') &&
      (rd === 'norte' || rd === 'nordeste' || rd === 'co')) {
    return 7;
  }
  return 12;
}
