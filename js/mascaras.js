// ============================================
// mascaras.js — Formatação automática de inputs
// ============================================

function maskCPF(valor) {
  return valor
    .replace(/\D/g, '')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

function maskCNPJ(valor) {
  return valor
    .replace(/\D/g, '')
    .replace(/(\d{2})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1/$2')
    .replace(/(\d{4})(\d{1,2})$/, '$1-$2');
}

function maskCelular(valor) {
  return valor
    .replace(/\D/g, '')
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d{1,4})$/, '$1-$2');
}

function aplicarMascaras() {
  document.getElementById('cpf').addEventListener('input', function () {
    this.value = maskCPF(this.value);
  });
  document.getElementById('cnpj').addEventListener('input', function () {
    this.value = maskCNPJ(this.value);
  });
  document.getElementById('cel').addEventListener('input', function () {
    this.value = maskCelular(this.value);
  });
}
