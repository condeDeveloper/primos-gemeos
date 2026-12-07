// Ate 10^10: duas passadas de ~2,5 min cada. Rodam uma vez, no job das tabelas do CI.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { decadas } from '../src/medidas.js'
import { corrida } from '../src/gemeos.js'

test('10^9 e 10^10: as contagens, Hardy-Littlewood e Brun', { timeout: 900000 }, () => {
  const t = decadas(10)
  const [l9, l10] = t.slice(8)
  assert.equal(l9.pi, 50847534)
  assert.equal(l9.gemeos, 3424506)
  assert.equal(l9.primos4, 3424680)
  assert.equal(l9.sexy, 6849047)
  assert.equal(l10.pi, 455052511)
  assert.equal(l10.gemeos, 27412679)
  assert.equal(l10.primos4, 27409999)
  assert.equal(l10.sexy, 54818296)
  assert.equal(l10.hl, 27411417)
  assert.equal((100 * l10.erroHL).toFixed(3), '-0.005')
  assert.equal(l10.brun.toFixed(9), '1.787478503')
  assert.equal(l10.brunCorrigido.toFixed(9), '1.902160356')
  assert.equal(l9.brunCorrigido.toFixed(9), '1.902160239')
})

test('a corrida ate 10^9: 1.081 trocas e os de distancia 4 na frente', { timeout: 300000 }, () => {
  const r = corrida(1e9)
  assert.deepEqual([r.trocas, r.ultima, r.lider], [1081, 168934607, 'primos4'])
})

test('a corrida ate 10^10: 3.984 trocas de lider, a ultima em 5.040.595.411', { timeout: 900000 }, () => {
  assert.deepEqual(corrida(1e10), {
    trocas: 3984, ultima: 5040595411, lider: 'gemeos',
    maxG: 3947, ondeG: 9481253029, maxQ: 2825, ondeQ: 3837518417
  })
})
