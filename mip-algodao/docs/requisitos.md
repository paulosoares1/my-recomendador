# Requisitos do projeto (definidos pelo agrônomo)

## Origem

Pedido da fazenda: um esquema de monitoramento baseado na realidade da fazenda. Plantio iniciado em 23/11/2026, emergência considerada em ~29/11/2026. Uma entrada de monitoramento e uma aplicação por semana. O foco de cada semana direciona o MIP conforme a fase do algodão, sem deixar de olhar o resto.

## Interface

- Cartão interativo e fácil de entender, usado no celular.
- Régua com 21 semanas e fases; destacar a semana atual pela data de emergência (editável por talhão).
- Pragas, doenças e deficiências com imagem; ao tocar, abrir ficha completa; imagem amplia em tela cheia.
- **Fotos reais** de pragas, doenças e deficiências, que abrem grandes para identificar o problema (pendente: ver CLAUDE.md).

## Pragas

- Manter: bicudo, pulgão, mosca-branca, ácaro-rajado, tripes, percevejos, broca-da-raiz.
- Lagartas: elasmo, lagarta-rosca, Spodoptera, lagarta-das-maçãs (Chloridea/Helicoverpa) e Rachiplusia (rara; "dificilmente").
- **Removidas:** lagarta-rosada e curuquerê (pouca ocorrência hoje).
- Para cada praga: ciclo, o que favorece a multiplicação (principalmente clima), curiosidades (ex.: quantos ovos o bicudo põe por ciclo).
- Para cada lagarta: a mariposa correspondente.

## Doenças

- Como identificar, por onde começa, sintomas, esporos visíveis.
- Épocas e clima favoráveis: chuva, temperatura, tempo de molhamento foliar. Destaque para ramulária e mancha-alvo.
- O técnico precisa entender quais cenários favorecem cada problema.

## Níveis

Para pragas, doenças e deficiências, mostrar três faixas: **abaixo do dano**, **atenção** e **grave**.

## Nutrientes

- Sintomas e por onde começam.
- Mobilidade na planta e no solo.
- Móvel na planta → sintoma começa no terço inferior (folhas velhas). Pouco móvel → folhas novas/ponteiro.
- Fase mais exigente de cada nutriente.

## Crescimento e regulador (regras do agrônomo — manter exatamente)

### Até o cut-out
- Entrenós de ~5 cm.
- Crescimento médio de 0,8 a 1,2 cm/dia.
  - Abaixo de 0,8 cm/dia: algodão travado.
  - Acima de 1,2 cm/dia: vigor alto, o que é muito bom.

### Nós acima da flor branca (a partir do florescimento)
Como contar: começar no primeiro nó do ponteiro que já tem uma folha pelo menos do tamanho de uma moeda (esse é o nó 1), descer contando até o último nó antes da flor branca de primeira posição no ramo. Ex.: contou 6 nós e a flor branca está no 7º nó → 6 nós acima da flor branca. É indicador de vigor, junto com o crescimento diário.

| Nós acima da flor branca | Leitura | Ação |
| --- | --- | --- |
| 7 | Atenção | Necessidade de regulador |
| 6 | Crescimento saudável | Manter |
| 5 | Atenção | Reduzir ou tirar regulador temporariamente |
| 4 ou menos | Entrando em cut-out | Se ainda quiser nós: tirar regulador imediatamente e entrar com adubação foliar para recuperar, crescer de novo e voltar a 6 nós |

### Capação (115 a 130 DAE)
Carregar nas doses de regulador e subir a flor branca até o primeiro nó do ponteiro. Considerar carga de estruturas produtivas, umidade do solo, corte de chuvas e previsão de chuva.

- Pouca chuva prevista e umidade reduzindo → capar logo.
- Pivô: não falta umidade; capar se a carga de pegamentos for boa.
- Sequeiro com poucos pegamentos (perda por apodrecimento por excesso de chuva ou por pragas) e chuvas adiante → postergar a capação para fazer mais nós e recuperar no ponteiro o que foi perdido.
- Sem chuva não adianta postergar: sem umidade a planta não faz nós nem estruturas.

## Pontos em aberto

- Fotos reais: depende de liberar `upload.wikimedia.org` e `commons.wikimedia.org` nas capacidades do claude.ai ou de fotos enviadas pela fazenda.
- Níveis de atenção e grave: referências práticas, só parte confirmada em fontes; validar com o protocolo da fazenda/consultoria.
- Faixa de entrenó 4,5–5,5 cm na calculadora: escolha de implementação, validar.
- Deficiências por fase: baseadas em conhecimento geral; validar.
