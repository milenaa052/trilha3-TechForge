# JSONPlaceholder API Tests

## Objetivo

Suíte de testes automatizados para validar endpoints públicos da API JSONPlaceholder usando:

- Jest
- Axios
- Padrão AAA (Arrange, Act, Assert)

---

# Estrutura

## Helpers

Local:
src/helpers/

Responsável por:
- validações reutilizáveis
- funções utilitárias
- schema checks

---

## Fixtures

Local:
src/fixtures/

Responsável por:
- payloads mockados
- dados reutilizáveis
- factories simples

---

## Tests

Local:
src/tests/

Organizados por feature:
- posts.test.js
- users.test.js

---

# Como rodar localmente

## Instalar dependências

npm install

## Executar testes

npm test

---

# Execução em CI

Exemplo GitHub Actions:

```yaml
name: API Tests

on:
  push:
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 20

      - run: npm install

      - run: npm test
```
---

# Independência dos testes

## Cada teste:

- cria seus próprios dados
- não depende de ordem de execução
- não compartilha estado
- não reutiliza respostas anteriores


## Validações aplicadas

Além de status code:

- schema validation
- tipo dos campos
- campos obrigatórios
- string não vazia
- formato de email
- presença de id
- igualdade de payload
- validação de contrato da API
- Estratégia AAA

## Todos os testes seguem:

- Arrange → preparação
- Act → execução
- Assert → validação

---

# Asserts Utilizados Explicitamente

| Assert | Objetivo |
|---|---|
| `toBe(200)` | validar status HTTP |
| `toHaveProperty()` | validar campos obrigatórios |
| `typeof === "string"` | validar tipos |
| `length > 0` | validar conteúdo não vazio |
| `toEqual({})` | validar resposta esperada |
| `includes("@")` | validar formato de email |
| `toBe(payload.title)` | validar integridade do payload |

---

# Cobertura dos Cenários

## Positivos
- GET válido
- POST válido
- PATCH válido
- Schema válido

## Negativos
- Recurso inexistente (404)

---

# Organização e Reutilização

| Elemento | Reuso |
|---|---|
| apiClient | conexão HTTP centralizada |
| fixtures | payloads reutilizáveis |
| helpers | validações reutilizáveis |
| tests por feature | manutenção facilitada |