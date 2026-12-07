// Os juizes: nenhum deles usa o crivo.
//
// 1. Divisao por tentativa: cada numero e testado sozinho, e os pares sao contados olhando
//    o numero e o numero + d. E lento e burro de proposito.
// 2. A contagem publicada: A007508 da OEIS (pares de primos gemeos abaixo de 10^n), copiada
//    para oeis/b007508.txt sem mexer.

import { readFileSync } from 'node:fs'

export function ehPrimoTentativa (n) {
  if (n < 2) return false
  if (n % 2 === 0) return n === 2
  for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false
  return true
}

// Pares (p, p + d) com p + d <= x, para d = 2, 4, 6, e a soma de Brun, por tentativa.
export function paresTentativa (x) {
  const r = { pi: 0, gemeos: 0, primos4: 0, sexy: 0, brun: 0 }
  for (let p = 2; p <= x; p++) {
    if (!ehPrimoTentativa(p)) continue
    r.pi++
    if (p + 2 <= x && ehPrimoTentativa(p + 2)) { r.gemeos++; r.brun += 1 / p + 1 / (p + 2) }
    if (p + 4 <= x && ehPrimoTentativa(p + 4)) r.primos4++
    if (p + 6 <= x && ehPrimoTentativa(p + 6)) r.sexy++
  }
  return r
}

// Os valores da A007508, na ordem do arquivo: [n, pares abaixo de 10^n].
export function a007508 () {
  const url = new URL('../oeis/b007508.txt', import.meta.url)
  return readFileSync(url, 'utf8').split('\n')
    .filter(l => l.trim() && !l.startsWith('#'))
    .map(l => l.trim().split(/\s+/).map(Number))
}
