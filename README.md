# QA E2E - GastroCore Lab

[![QA E2E](https://github.com/vitorsantabi/qa-gastrocore-ci/actions/workflows/qa-e2e.yml/badge.svg)](https://github.com/vitorsantabi/qa-gastrocore-ci/actions/workflows/qa-e2e.yml)

Projeto independente de automação E2E com Playwright e GitHub Actions para o ambiente público do [GastroCore Lab](https://lab.gastrocore.cesic.com.br/).

## Estratégia da esteira

Os testes são executados automaticamente em push e pull request para `main`, além de execução manual e agendamento diário.
A matriz valida Chromium, Firefox e WebKit, com `fail-fast: false`, para que a falha em um navegador não interrompa os demais.
A configuração aplica retentativas no CI e coleta screenshot e trace para facilitar o diagnóstico de falhas.
O relatório HTML e os resultados são publicados como Artifact por 7 dias, e um resumo é exibido no Job Summary.

## Cenários atuais

1. A página inicial responde com HTTP 200.
2. O título da página identifica o GastroCore.
3. O documento principal é renderizado com conteúdo visível.

> Os cenários atuais são smoke tests públicos e não exigem credenciais. Fluxos autenticados ou operações que alterem dados dependem de uma conta de teste autorizada e de mapeamento da interface.

## Executar localmente

```bash
npm install
npx playwright install
npm test
```

Para apontar para outro ambiente:

```bash
BASE_URL=https://lab.gastrocore.cesic.com.br npm test
```

## Estrutura

```text
.github/workflows/qa-e2e.yml
tests/gastrocore.spec.ts
playwright.config.ts
package.json
```
