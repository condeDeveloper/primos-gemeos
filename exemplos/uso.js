// node exemplos/uso.js
import { pares, marcosDecimais, corrida, constanteGemeos } from '../src/index.js'

for (const l of pares(marcosDecimais(7))) {
  console.log(`ate ${l.x}: ${l.gemeos} pares de gemeos, ${l.primos4} a distancia 4, soma de Brun ${l.brun.toFixed(6)}`)
}
console.log('corrida ate 10^6:', corrida(1e6))
console.log('C2 =', constanteGemeos())
