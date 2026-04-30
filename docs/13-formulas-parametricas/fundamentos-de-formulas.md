# Fundamentos de Formulas

## Objetivo
Definir a base de formulas parametricas que transforma variaveis capturadas em geometria controlada para criacao de template.

## Pre-requisitos
- Captura parametrica validada no bloco `12 Captura Parametrica`.
- Variaveis obrigatorias com nome, unidade e limites definidos.
- Modelo CAD estabilizado para evitar quebra de regra durante testes.

## Conceitos principais

### Variavel de entrada
Valor vindo de medida, cadastro tecnico ou parametro de usuario.

### Variavel derivada
Valor calculado por formula com base em entradas e regras.

### Regra de seguranca
Limite que protege a geometria contra distorcao e valores invalidos.

## Estrutura recomendada de formula
1. Declare entradas obrigatorias.
2. Aplique normalizacao de unidade.
3. Calcule derivacoes em ordem logica.
4. Aplique limites minimos e maximos.
5. Retorne saidas para segmentos/pontos do molde.

## Boas praticas
- Mantenha cada formula com responsabilidade unica.
- Nomeie variaveis por contexto tecnico, nunca por tela.
- Evite dependencias circulares entre formulas.
- Use comentarios curtos para regras nao obvias.

## Erros comuns
- Misturar unidades sem conversao explicita.
- Reaproveitar variavel para finalidades diferentes.
- Aplicar limite depois da geometria ja ter sido atualizada.
- Omitir tratamento para entrada ausente.

## Proximos passos
- Modelar regras em [Variaveis, Regras e Expressoes](variaveis-regras-e-expressoes.md).
- Validar comportamento em [Testes e Homologacao](testes-e-homologacao.md).
