# Comando: /plan

Cria um plano de implementação editável antes de começar a codar.

## Uso

```
/plan "Descreva a feature ou objetivo"
```

## O que o comando faz

1. Entende o objetivo e o escopo.
2. Identifica pré-requisitos (ex: `replica-recon` já rodou?).
3. Define marcos numerados com tarefas, arquivos e critério de aceite.
4. Lista os 3 maiores riscos e como mitigá-los.
5. Define o próximo passo (qual agente/comando executar).

## Saída

Um arquivo `PLANO.md` (ou `plano.md`) na raiz do projeto, editável.

## Exemplo

```
/plan "Adicionar cadastro de usuários com email e senha"
```
