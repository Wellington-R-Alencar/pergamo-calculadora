# Calculadora DIFAL / ICMS — Pérgamo Contábil

Página HTML standalone para embed/iframe no site WordPress da Pérgamo Contábil.

## Estrutura do projeto

```
pergamo-calculadora/
├── index.html          # Página principal
├── css/
│   └── style.css       # Estilos (tema dark/dourado da Pérgamo)
└── js/
    ├── dados.js        # Alíquotas dos 27 estados e lógica de regiões
    ├── mascaras.js     # Formatação automática: CPF, CNPJ, celular
    ├── calculo.js      # Cálculo de ICMS interno, interestadual e DIFAL
    └── app.js          # Inicialização, validação e navegação entre etapas
```

## Como rodar localmente

Abra `index.html` diretamente no navegador, ou use a extensão
**Live Server** no VS Code (botão direito → "Open with Live Server").

## Como integrar no WordPress

1. Faça upload dos arquivos para o servidor (ex: `wp-content/uploads/calculadora/`)
2. Crie uma nova página no WordPress chamada **"Calculadora ICMS/DIFAL"**
3. Adicione um bloco **HTML Personalizado** com:

```html
<iframe
  src="URL_DO_ARQUIVO/index.html"
  width="100%"
  height="800"
  frameborder="0"
  style="border: none;">
</iframe>
```

4. No menu do WordPress, crie o item **Ferramentas** com submenu apontando para essa página.

## Destino dos dados capturados (pendente definição do cliente)

O ponto de integração está em `js/app.js`, função `coletarDados()`.
Após definir com o cliente, implementar uma das opções:

### Opção A — Google Sheets (via Apps Script)
```js
fetch('https://script.google.com/macros/s/SEU_ID/exec', {
  method: 'POST',
  body: JSON.stringify(dados),
});
```

### Opção B — Banco de dados próprio (API REST)
```js
fetch('https://SUA_API/leads', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(dados),
});
```

### Opção C — Tabela WordPress (via WP REST API ou plugin)
Usar plugin como **WPForms** ou endpoint customizado no `functions.php`.

## Notas técnicas

- Alíquotas internas baseadas na legislação vigente (2024/2025)
- Alíquota interestadual: 7% (Sul/Sudeste → N/NE/CO) ou 12% (demais)
- Partilha DIFAL B2C: 60% estado destino / 40% estado origem (EC 87/2015, após 2019)
- Sem dependências externas além do Tabler Icons (CDN)
