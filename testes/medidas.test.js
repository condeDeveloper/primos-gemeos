import { test } from 'node:test'
import assert from 'node:assert/strict'
import { decadas, constanteGemeos, li2 } from '../src/medidas.js'
import { corrida } from '../src/gemeos.js'

test('a constante dos gemeos calculada fica a 3e-10 do valor publicado', () => {
  // 0,66016181584686957... (Wrench, 1961); o produto ate 10^7 com a cauda aproximada da 0,6601618156
  assert.ok(Math.abs(constanteGemeos() - 0.6601618158468696) < 3e-10)
})

test('Li2 por Simpson', () => {
  assert.ok(Math.abs(li2(1e6) - 6246.975735) < 1e-3)
  assert.ok(Math.abs(li2(1e9) - 2594294.3635) < 1e-2)
})

test('a tabela ate 10^8, linha por linha', () => {
  const t = decadas(8)
  assert.deepEqual(t.map(l => l.gemeos), [2, 8, 35, 205, 1224, 8169, 58980, 440312])
  assert.deepEqual(t.map(l => l.primos4), [1, 8, 41, 203, 1216, 8144, 58622, 440258])
  assert.deepEqual(t.map(l => l.sexy), [0, 15, 74, 411, 2447, 16386, 117207, 879908])
  assert.deepEqual(t.map(l => l.hl), [5, 14, 46, 214, 1249, 8248, 58754, 440368])
  // o erro de Hardy e Littlewood troca de sinal no 10^7 e volta no 10^8
  assert.ok(t[5].erroHL > 0 && t[6].erroHL < 0 && t[7].erroHL > 0)
  assert.equal(t[7].brun.toFixed(9), '1.758815621')
  assert.equal(t[7].brunCorrigido.toFixed(9), '1.902167938')
})

test('Brun corrigido fica a 0,002 de 1,9022 desde 10^3 (no 10^2 ainda erra por 0,0022)', () => {
  const t = decadas(8)
  assert.ok(Math.abs(t[1].brunCorrigido - 1.9022) > 0.002)
  for (const l of t.slice(2)) assert.ok(Math.abs(l.brunCorrigido - 1.9022) < 0.002, String(l.x))
})

test('a corrida ate 10^7 e 10^8', () => {
  assert.deepEqual([corrida(1e7).trocas, corrida(1e7).ultima], [234, 945211])
  const r = corrida(1e8)
  assert.deepEqual([r.trocas, r.ultima, r.lider], [392, 99244711, 'gemeos'])
})
