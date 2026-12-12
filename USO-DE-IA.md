# Uso de IA neste projeto

Parte deste repositório foi produzida com ajuda do Claude (assistente de IA da Anthropic). Este arquivo registra o que foi gerado com IA e o que foi decisão e trabalho do autor.

## Trechos gerados com ajuda de IA

| Arquivo | O que foi gerado |
|---|---|
| `src/gastos.js` | Funções `calcularTotal`, `converterParaCentavos`, `formatarReais`, `formatarData` e `filtrarPorMes` |
| `src/gastos.test.js` | Testes automáticos dessas funções |
| `src/App.jsx` | Tela do site: formulário, lista de gastos, total do mês e gravação no navegador |
| `src/App.css` e `src/index.css` | Estilo visual da tela |
| `README.md` | Texto de apresentação do projeto |

Os trechos de código gerados trazem o comentário `// Gerado com ajuda de IA (Claude)`.

Também foi usada IA para estruturar o planejamento do portfólio (PDF entregue na disciplina) e para tirar dúvidas sobre Git, GitHub, Vercel, Vitest e mensagens de erro.

## Decisões e trabalho do autor

- Escolha do projeto, do cruzamento da SWOT e do local de publicação.
- Divisão do escopo em três níveis e critérios de aceitação.
- Regras de validação do valor: aceitar só ponto, rejeitar vazio, espaços, letras, zero, negativos e mais de duas casas decimais.
- Decisão de o usuário digitar em reais e o programa converter para centavos, arredondar e voltar para reais na saída.
- Categorias (Mercado, Lazer, Gasto fixo e Outros), formato da data (dia, mês e ano na tela) e nomes dos campos.
- Criação do projeto com Vite e React, do repositório no GitHub e da publicação na Vercel.
- Configuração do comando `npm test`, execução e conferência dos testes, e correção dos problemas encontrados no caminho (login do GitHub, arquivo de teste duplicado e servidor de desenvolvimento já ligado).
- Teste manual do site publicado.