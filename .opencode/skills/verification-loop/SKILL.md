# Skill: verification-loop

Loop de verificação contínuo: testes, tipos, lint e build a cada mudança significativa.

## Quando ativar

Durante implementação ativa, para garantir que nada seja quebrado silenciosamente.

## Passos

1. Após cada mudança, rode `verify`.
2. Se falhar, corrija antes de continuar.
3. Registre o resultado no checkpoint.
4. Apenas prossiga quando tudo estiver verde.

## Saída

- Código sempre verificado
- Falhas capturadas cedo
