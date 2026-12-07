# Primos gêmeos

Pares de primos (p, p + 2) contados até 10^10 por um crivo de Eratóstenes segmentado, em Node puro, sem dependência nenhuma. Junto vêm os pares a distância 4 e a distância 6, a previsão de Hardy e Littlewood e a soma de Brun, a soma dos inversos de todos os gêmeos, que converge mesmo sem ninguém saber se eles acabam.

---

## Os quatro achados

**1. Até 10^10 são 27.412.679 pares, e a contagem bate com a OEIS nas dez potências de 10.** A A007508 dá o número de pares abaixo de cada 10^n. O crivo chega a 10^10 em uns 140 segundos, e cada linha da tabela bate.

**2. A previsão de Hardy e Littlewood erra por 1.262 pares em 27 milhões, e troca de sinal três vezes.** A fórmula é 2·C2·Li2(x), com a constante C2 = 0,66016... calculada aqui pelo produto sobre os primos. Até 10^6 ela sobra. No 10^7 ela fica abaixo, nos 10^8 e 10^9 volta a sobrar, e no 10^10 fica abaixo de novo, por 0,005%.

**3. A soma de Brun crua ainda está 0,115 abaixo do limite em 10^10, e a correção de cauda acerta sete casas.** Somando 1/p + 1/(p + 2) até 10^10 dá 1,787478503. Somando ainda 4·C2/ln x, a estimativa do que falta, dá 1,902160356 em 10^10 e 1,902160239 em 10^9. O valor publicado é 1,902160583 (Sebah e Demichel, 2002), a 2,3·10^−7 do de 10^10.

**4. Gêmeos e primos a distância 4 trocam de liderança 3.984 vezes até 10^10.** Pela heurística os dois deveriam empatar, e empatam no limite: em 10^10 são 27.412.679 contra 27.409.999. Mas a liderança vai e volta: a última troca é em 5.040.595.411, e a maior vantagem de cada lado é 3.947 pares para os gêmeos e 2.825 para os de distância 4. Já os de distância 6 são o dobro: 54.818.296, razão 1,9997.

---

## A tabela

Tudo sai de `node ferramentas/medidor.js decadas 10` e está preso em `testes/`.

| x | primos | gêmeos | distância 4 | distância 6 | Hardy-Littlewood | erro | Brun | Brun + 4·C2/ln x |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 10^1 | 4 | 2 | 1 | 0 | 5 | 141,809% | 0,876190476 | 2,023009011 |
| 10^2 | 25 | 8 | 8 | 15 | 14 | 69,194% | 1,330990366 | 1,904399633 |
| 10^3 | 168 | 35 | 41 | 74 | 46 | 30,844% | 1,518032464 | 1,900305308 |
| 10^4 | 1.229 | 205 | 203 | 411 | 214 | 4,493% | 1,616893557 | 1,903598191 |
| 10^5 | 9.592 | 1.224 | 1.216 | 2.447 | 1.249 | 2,019% | 1,672799585 | 1,902163292 |
| 10^6 | 78.498 | 8.169 | 8.144 | 16.386 | 8.248 | 0,967% | 1,710776931 | 1,901913353 |
| 10^7 | 664.579 | 58.980 | 58.622 | 117.207 | 58.754 | −0,383% | 1,738357044 | 1,902188263 |
| 10^8 | 5.761.455 | 440.312 | 440.258 | 879.908 | 440.368 | 0,013% | 1,758815621 | 1,902167938 |
| 10^9 | 50.847.534 | 3.424.506 | 3.424.680 | 6.849.047 | 3.425.308 | 0,023% | 1,774735958 | 1,902160239 |
| 10^10 | 455.052.511 | 27.412.679 | 27.409.999 | 54.818.296 | 27.411.417 | −0,005% | 1,787478503 | 1,902160356 |

Um par entra na linha de x quando o maior dos dois é no máximo x, que é o "abaixo de 10^n" da OEIS.

### A corrida entre os gêmeos e os de distância 4

| até | trocas de líder | última troca | líder no fim |
| --- | --- | --- | --- |
| 10^6 | 234 | 945.211 | gêmeos |
| 10^7 | 234 | 945.211 | gêmeos |
| 10^8 | 392 | 99.244.711 | gêmeos |
| 10^9 | 1.081 | 168.934.607 | distância 4 |
| 10^10 | 3.984 | 5.040.595.411 | gêmeos |

Empate não conta como troca: a troca é quando a diferença passa de positiva para negativa, ou o contrário.

---

## Como funciona

**O crivo.** `src/crivo.js` guarda só os ímpares, em segmentos de 2^18, e risca os múltiplos dos primos até a raiz de 10^10. Cada segmento vem com uma borda de 8 números já crivada.

**Os pares.** `src/gemeos.js` conta cada par pelo maior dos dois: quando aparece o primo q, olha se q − 2, q − 4 ou q − 6 foram primos. Como a distância é no máximo 6, basta lembrar os três últimos primos, e um par que atravessa a fronteira de dois segmentos não precisa de cuidado.

**A constante.** C2 é o produto de p(p − 2)/(p − 1)^2 sobre os primos ímpares. O programa faz o produto até 10^7 e corrige a cauda por exp(−1/(L ln L)). Dá 0,6601618156, a 2,3·10^−10 do valor publicado.

**A soma de Brun.** São 27 milhões de parcelas pequenas, somadas com compensação de Kahan.

---

## Os juízes

**A divisão por tentativa.** `src/juiz.js` testa cada número sozinho, sem crivo, e conta os pares olhando p e p + d. Até 200.000 as contagens das três distâncias e a soma de Brun batem com as do crivo, marco por marco.

**A OEIS.** `oeis/b007508.txt` é a A007508 copiada sem mexer. Até 10^8 ela roda em todo teste, e 10^9 e 10^10 rodam no job das tabelas do CI.

---

## O que as medidas me corrigiram

Escrevi um teste dizendo que a soma de Brun corrigida já ficava a 0,002 de 1,9022 desde 10^2. A tabela mostrou que no 10^2 ela dá 1,9044, a 0,0022. A faixa só vale a partir de 10^3, e o teste agora confere também que no 10^2 ela ainda não vale.

---

## Como usar

Node 20 ou mais novo. Sem dependência.

```bash
npm test                                      # os leves; pesados.test.js leva uns 5 min
node ferramentas/medidor.js decadas 10        # ~2,5 min
node ferramentas/medidor.js corrida 10        # ~2,5 min
node ferramentas/medidor.js constante
node exemplos/uso.js
```

```js
import { pares, corrida } from 'primos-gemeos'

pares([1e6])[0].gemeos        // 8169
corrida(1e6).trocas           // 234
```

## Os arquivos

- `src/crivo.js`: o crivo segmentado só de ímpares, com borda.
- `src/gemeos.js`: os pares por distância, a soma de Brun e a corrida.
- `src/juiz.js`: a divisão por tentativa e a leitura da A007508.
- `src/medidas.js`: a constante C2, Li2 e a tabela.
- `ferramentas/medidor.js`: imprime as tabelas.
- `testes/`: 18 testes; 10^9 e 10^10 ficam em `pesados.test.js`.

## Licença

MIT.
