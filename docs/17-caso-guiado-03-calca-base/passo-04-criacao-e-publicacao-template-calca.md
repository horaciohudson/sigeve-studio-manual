# Passo 04 Criacao e Publicacao (Calca)

## Objetivo
Consolidar captura e formulas da calca em template publicavel com versao controlada e validacao de uso piloto.

## Procedimento
1. Crie template da calca com metadados completos.
2. Vincule versoes aprovadas da captura e formulas.
3. Configure entradas obrigatorias e mensagens de erro.
4. Gere molde em perfis minimo, nominal e maximo.
5. Publique em status `Piloto` e monitore os primeiros ciclos.

## Checkpoint de validacao
- Template visivel na biblioteca apos atualizacao.
- Geracao sem erro bloqueante.
- Resultado coerente em gancho, entrepernas, joelho e barra.

## Evidencia recomendada
- Changelog da versao publicada.
- Smoke test pos-publicacao anexado.
- Versao estavel anterior registrada para rollback.

## Encerramento do caso
- Marque caso 03 como concluido.
- Compare ganhos com casos 01 e 02.
- Defina proximo caso para categoria especializada.

## Erros comuns
- Publicar sem validar perfil maximo.
- Alterar entrada obrigatoria sem atualizar versao.
- Nao comunicar time sobre nova versao do template.

## Proximos passos
- Revisitar [Versionamento e Publicacao de Template](../14-manual-de-templates/versionamento-e-publicacao-de-template.md).
- Seguir operacao padrao via [Biblioteca de Templates](../05-medidas-cadastros-e-templates/biblioteca-de-templates.md).
