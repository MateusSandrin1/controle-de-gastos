# Controle de Gastos

Site simples e gratuito para anotar os gastos e ver quanto já foi gasto no mês. Funciona no celular e no computador, sem cadastro. Os dados ficam salvos no próprio navegador.

Site publicado: https://controle-de-gastos-ten-mu.vercel.app

Projeto de portfólio da disciplina GCC265 Mentoria Acadêmica I (Sistemas de Informação, UFLA), de Mateus Mendonça Sandrin.

## O que o site faz

- Cadastra um gasto com descrição (opcional), valor em reais, data e categoria (Mercado, Lazer, Gasto fixo ou Outros).
- Mostra o total do mês atual.
- Lista todos os gastos cadastrados, do mais recente para o mais antigo.
- Valida o valor digitado e mostra uma mensagem quando ele é inválido: vazio, com espaço, com letras, com vírgula, zero, negativo ou com mais de duas casas decimais.
- Guarda os gastos no navegador, então eles continuam na lista depois de recarregar a página.

## Como o valor é tratado

Quem usa o site digita o valor em reais, com ponto (por exemplo, `85.40`). O programa converte para centavos inteiros (`8540`), faz as contas com inteiros e só converte de volta para reais na hora de mostrar na tela. Isso evita erros de arredondamento que acontecem ao somar números com vírgula no JavaScript, como `0.1 + 0.2`.

## Como rodar no seu computador

Pré-requisito: Node.js instalado (versão LTS).

```
npm install
npm run dev
```

Depois, abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

## Como rodar os testes

```
npm test
```

Os testes automáticos cobrem o cálculo do total, a conversão e validação do valor digitado, a formatação de moeda e de data e o filtro por mês.

## Tecnologias

- React
- Vite
- Vitest (testes automáticos)
- Vercel (publicação)

## Estado do projeto

Nível **mínimo viável** concluído. Os próximos passos planejados são editar e excluir gastos, filtrar por mês e por categoria e mostrar o total por categoria.

## Uso de IA

Parte do código foi gerada com ajuda do Claude (Anthropic), e cada trecho foi revisado, executado e compreendido pelo autor. Os detalhes estão em [USO-DE-IA.md](USO-DE-IA.md).