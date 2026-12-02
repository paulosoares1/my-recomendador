# MIP Algodão — cartão de campo semanal

Ferramenta web estática (HTML, CSS e JS puros, sem build) para o técnico de campo fazer o Manejo Integrado de Pragas (MIP) do algodão semana a semana, a partir da emergência do talhão. Uso principal: celular, no campo.

Requisitos completos do agrônomo responsável: `docs/requisitos.md`. Leia antes de mudar conteúdo técnico.

## Estrutura

```
index.html          página única; carrega os scripts na ordem abaixo
css/style.css       estilos (tema claro/escuro, layout mobile-first)
js/ilustracoes.js   objeto A: chave → SVG desenhado à mão (pragas, doenças, deficiências, mariposas)
js/dados.js         conteúdo técnico: P (pragas), D (doenças), F (deficiências), PH (fases), W (21 semanas)
js/fotos.js         objeto FOTOS: fotos reais por item (vazio hoje)
js/app.js           lógica: régua de semanas, cartão, ficha, zoom, guia visual, calculadoras
fotos/              arquivos de foto (jpg/png/webp)
docs/               requisitos e fontes
```

A ordem dos `<script>` importa: `ilustracoes` → `dados` → `fotos` → `app`. São scripts clássicos com `const` globais; não há módulos.

## Como rodar

Abra `index.html` no navegador, ou sirva a pasta: `python3 -m http.server 8000`.

## Modelo de dados (js/dados.js)

- Praga, doença: `{n, s, q, im:[[chaveSVG, legenda]], rec, ini, cli, cic, cur, lv:[abaixo, atenção, grave]}`
  - `n` nome, `s` nome científico, `q` termo da busca "Ver fotos reais"
  - `rec` como reconhecer, `ini` onde olhar / por onde começa, `cli` clima que favorece, `cic` ciclo, `cur` curiosidade
- Deficiência: `{n, pl, so, soT, q, im, rec, ini, ep, cur, lv}`; `pl`/`so` = `"m"` móvel ou `"p"` pouco móvel (planta / solo)
- Semana `W[i]`: `[fase, pragas[[chave, rótulo, prioridade?]], doenças[chaves], deficiências[chaves], outrosPontos[], dica]`
  - Pontos que começam com `R` (`"r:"`) viram link para a seção de regulador.
- Semana 1 = 0–7 DAE; semana n = (n−1)·7+1 a n·7 DAE; semana 21 = 141+ DAE.

## Fotos reais (pendência principal)

O usuário quer fotos reais, que abram grandes ao tocar. O suporte já existe:

1. Coloque o arquivo em `fotos/` (nome sugerido: `<chave>-<n>.jpg`, ex.: `ralu-1.jpg`).
2. Registre em `js/fotos.js`: `FOTOS.ralu=[{arquivo:"fotos/ralu-1.jpg", legenda:"...", credito:"autor, licença, origem"}]`.
3. A ficha mostra as fotos antes das ilustrações; tocar abre em tela cheia.

Use só fotos da própria fazenda ou com licença aberta (ex.: Wikimedia Commons, CC BY / CC BY-SA), sempre com crédito. Otimize para celular (lado maior ~1200 px, < 300 KB).

## Convenções

- Texto em português do Brasil, linguagem de campo, frases curtas.
- Níveis de controle são referências práticas: o rodapé avisa para confirmar com o protocolo da fazenda. Não apresentar como recomendação oficial.
- Áreas de toque ≥ 44 px; nada pode alargar uma tela de 360 px.
- `localStorage` guarda só a data de emergência (com try/catch).
- Após mudar algo, testar em 390×844 sem erros no console.
