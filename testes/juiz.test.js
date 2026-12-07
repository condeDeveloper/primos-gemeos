import { test } from 'node:test'
import assert from 'node:assert/strict'
import { pares, marcosDecimais } from '../src/gemeos.js'
import { paresTentativa, ehPrimoTentativa, a007508 } from '../src/juiz.js'

test('a divisao por tentativa conhece os primos pequenos', () => {
  const ps = []
  for (let n = 0; n < 50; n++) if (ehPrimoTentativa(n)) ps.push(n)
  assert.deepEqual(ps, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47])
})

test('crivo e tentativa concordam em todo marco ate 200.000', () => {
  for (const x of [10, 97, 1000, 4321, 50000, 200000]) {
    const [c] = pares([x])
    const t = paresTentativa(x)
    assert.equal(c.pi, t.pi, 'pi ' + x)
    assert.equal(c.gemeos, t.gemeos, 'gemeos ' + x)
    assert.equal(c.primos4, t.primos4, 'distancia 4 ' + x)
    assert.equal(c.sexy, t.sexy, 'distancia 6 ' + x)
    assert.ok(Math.abs(c.brun - t.brun) < 1e-12, 'Brun ' + x)
  }
})

test('as contagens batem com a A007508 ate 10^8', () => {
  const oeis = new Map(a007508())
  for (const l of pares(marcosDecimais(8))) {
    assert.equal(l.gemeos, oeis.get(Math.round(Math.log10(l.x))), String(l.x))
  }
})

test('o arquivo da OEIS tem os 19 termos, de 10^1 a 10^19', () => {
  const a = a007508()
  assert.equal(a.length, 19)
  assert.deepEqual(a[0], [1, 2])
  assert.deepEqual(a[9], [10, 27412679])
})
