# MIP Algodão — cartão de campo semanal

Cartão interativo para o monitoramento de pragas, doenças e deficiências do algodão, semana a semana após a emergência, com calculadoras de crescimento, nós acima da flor branca e capação.

**Abrir:** dê dois cliques em `index.html` ou rode `python3 -m http.server 8000` nesta pasta e acesse http://localhost:8000.

**Para o Claude Code:** comece por `CLAUDE.md` (estrutura e convenções) e `docs/requisitos.md` (regras técnicas e pendências).

Próximo passo sugerido: incluir fotos reais em `fotos/` e registrá-las em `js/fotos.js`.

## Uso off-line

- **Arquivo único:** `mip-algodao-offline.html` tem tudo embutido. Envie para o celular (WhatsApp, Drive, cabo), abra no navegador e funciona sem internet. As fontes caem para as do sistema.
- **PWA:** se a pasta for publicada em HTTPS (ex.: GitHub Pages), o `sw.js` guarda tudo no primeiro acesso e o cartão pode ser instalado na tela inicial. Ao mudar qualquer arquivo, aumente `VERSAO` em `sw.js` e regenere o arquivo único.
