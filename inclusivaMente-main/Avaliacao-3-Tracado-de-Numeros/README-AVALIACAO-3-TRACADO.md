# Engenharia de Software — Lista de Avaliação 3
## InclusivaMente — Desenho e traçado de números

Código testado: `apps/web/src/lib/numberTracePaths.ts`.
Suíte individual: `apps/web/src/lib/numberTracePaths.avaliacao3.test.ts`.

O módulo gera atividades para desenhar números de um ou dois algarismos,
calculando coordenadas, pontos-guia e caminhos SVG para acompanhar o traçado.
Ferramentas: TypeScript, Node.js Test Runner (node:test) e node:assert/strict.

## Cenários de teste

| Nº | Cenário | Resultado esperado |
|---|---|---|
| 1 | Fase desconhecida | Zero rodadas |
| 2 | Rodadas após a quarta | Sequência de alvos se repete |
| 3 | Semente zero | Mesmo resultado da semente 1 |
| 4 | Ordem dos algarismos | Corresponde ao número-alvo |
| 5 | Dimensões da área | 120 ou 254 por 160, com separação de 14 |
| 6 | Comprimento acumulado | Soma das distâncias euclidianas |
| 7 | Pontos-guia | Espaçamento uniforme ao longo do traço |
| 8 | Distância zero ou negativa | Caminho vazio |
| 9 | Distância igual ou superior ao comprimento | Caminho completo |
| 10 | Distância intermediária | Interpolação correta das coordenadas |

## Passo a passo

1. Instale Node.js 24 (versão verificada: 24.22.3).
2. Extraia este pacote na raiz do repositório InclusivaMente, preservando
   a estrutura de pastas e os arquivos originais.
3. Abra o terminal na raiz e execute `node --version`.
4. Execute os testes individuais:

   ```bash
   node --test apps/web/src/lib/numberTracePaths.avaliacao3.test.ts
   ```

5. Opcionalmente, execute também os cinco testes preexistentes:

   ```bash
   node --test apps/web/src/lib/numberTracePaths.test.ts apps/web/src/lib/numberTracePaths.avaliacao3.test.ts
   ```

Não é necessário instalar dependências, iniciar servidor, navegador ou
configurar banco de dados. O npm test original da raiz não inclui os testes
do frontend. Os testes exercitam a lógica isoladamente e não simulam a
interação física do usuário com a tela.

## Resultado

Suíte individual: 10 aprovados, 0 falhas.
Suítes combinadas: 15 aprovados, 0 falhas.
Nenhum arquivo original foi modificado.

## Entrega

Inclua os arquivos deste pacote no seu repositório GitHub e envie o link
pelo SIGAA. Os 10 cenários são novos em relação aos cinco testes originais.
Confirme com os colegas a diferença mínima de cinco testes individuais.
