import { test } from 'node:test'
import assert from 'node:assert/strict'
import { varre, primosAte, BORDA } from '../src/crivo.js'
import { pares, marcosDecimais, corrida } from '../src/gemeos.js'

test('o crivo segmentado acha os mesmos primos que o crivo simples ate 3 milhoes', () => {
  const fim = 3_000_000
  const simples = primosAte(fim)
  const seg = [2]
  varre(fim + 1, (lo, primo, n) => {
    for (let k = 0; k < n; k++) if (primo[k] && lo + 2 * k + 1 <= fim) seg.push(lo + 2 * k + 1)
  })
  assert.deepEqual(seg, simples)
})

test('a borda do segmento ja vem crivada', () => {
  // o primeiro segmento vai ate 2^19; a borda cobre os impares logo depois
  varre(1 << 19, (lo, primo, n) => {
    if (lo !== 0) return
    for (let k = n; k < n + BORDA / 2; k++) {
      const v = 2 * k + 1
      const ehPrimo = primosAte(v).at(-1) === v
      assert.equal(Boolean(primo[k]), ehPrimo, String(v))
    }
  })
})

test('os pares ate 100 sao os da lista', () => {
  const [l] = pares([100])
  assert.equal(l.pi, 25)
  assert.equal(l.gemeos, 8) // (3,5) (5,7) (11,13) (17,19) (29,31) (41,43) (59,61) (71,73)
  assert.equal(l.primos4, 8) // (3,7) (7,11) (13,17) (19,23) (37,41) (43,47) (67,71) (79,83)
  assert.equal(l.sexy, 15)
})

test('um par conta no marco em que o MAIOR dos dois chega', () => {
  // (11, 13): com marco 12 ainda nao entrou, com marco 13 entrou
  assert.equal(pares([12])[0].gemeos, 2)
  assert.equal(pares([13])[0].gemeos, 3)
})

test('marcos decimais', () => {
  assert.deepEqual(marcosDecimais(3), [10, 100, 1000])
})

test('a corrida ate 10^6: 234 trocas de lider, a ultima em 945.211', () => {
  const r = corrida(1e6)
  assert.equal(r.trocas, 234)
  assert.equal(r.ultima, 945211)
  assert.equal(r.lider, 'gemeos')
})
