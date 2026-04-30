# Versionamento e Publicacao de Template

## Objetivo
Controlar evolucao de template com seguranca operacional, rastreabilidade e plano de rollback.

## Politica de versao sugerida
- `Major`: quebra de compatibilidade de entrada ou comportamento.
- `Minor`: nova capacidade sem quebra de uso existente.
- `Patch`: correcao de defeito sem alterar conceito da peca.

## Pacote minimo de publicacao
- Template com metadados atualizados.
- Referencia de versao da captura.
- Referencia de versao das formulas.
- Evidencia de teste e homologacao.
- Nota curta de mudancas para usuarios.

## Procedimento de publicacao

### 1. Preparar release
1. Atribua nova versao seguindo regra de impacto.
2. Atualize changelog tecnico do template.
3. Defina status de rollout (`Piloto` ou `Ativo`).

### 2. Publicar e validar
1. Publique no repositorio de templates.
2. Atualize biblioteca e execute teste de fumaca.
3. Monitore feedback inicial da modelagem.

### 3. Tratar incidente
1. Se houver desvio critico, aplique rollback imediato.
2. Reabra investigacao com causa raiz.
3. Replaneje nova versao com correcao.

## Checklist de encerramento
- Versao publicada e visivel na biblioteca.
- Changelog compartilhado com equipe.
- Rollback testado para ultima versao estavel.
- Chamados iniciais monitorados por janela de observacao.

## Erros comuns
- Publicar sem changelog.
- Alterar entrada obrigatoria sem elevar versao corretamente.
- Ignorar teste de fumaca pos-publicacao.
- Nao sinalizar time sobre nova versao disponivel.

## Proximos passos
- Retornar a [Biblioteca de Templates](../05-medidas-cadastros-e-templates/biblioteca-de-templates.md) para operacao cotidiana.
