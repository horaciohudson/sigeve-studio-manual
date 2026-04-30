# Passo 04 Criacao e Publicacao do Template

## Objetivo
Consolidar captura e formulas em um template publicavel, com versao, validacao final e plano de rollback.

## Procedimento
1. Crie o template com metadados tecnicos completos.
2. Vincule versao da captura e versao das formulas homologadas.
3. Configure campos de entrada e mensagens de validacao.
4. Gere molde de teste para tres perfis de medida.
5. Publique em status `Piloto` e monitore feedback inicial.

## Checkpoint de validacao
- Template aparece na biblioteca apos atualizacao.
- Geracao nao apresenta erro bloqueante.
- Resultado final corresponde ao comportamento esperado da peca.

## Evidencia recomendada
- Changelog da versao publicada.
- Registro de smoke test pos-publicacao.
- Identificador da ultima versao estavel para rollback.

## Encerramento do caso
- Marque treinamento como concluido.
- Registre licões aprendidas e pontos de melhoria.
- Defina proximo caso didatico para outra familia de peca.

## Erros comuns
- Publicar sem teste pos-publicacao.
- Alterar entradas sem atualizar versao.
- Nao comunicar equipe sobre disponibilidade do template.

## Proximos passos
- Revisitar [Versionamento e Publicacao de Template](../14-manual-de-templates/versionamento-e-publicacao-de-template.md) para padrao operacional.
- Operar no fluxo normal via [Biblioteca de Templates](../05-medidas-cadastros-e-templates/biblioteca-de-templates.md).
