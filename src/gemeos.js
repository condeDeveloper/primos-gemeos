// Pares de primos (p, p + d) para d = 2, 4 e 6, contados ate cada marco, e a soma de Brun.
//
// O par e contado pelo maior dos dois: quando o primo q aparece, olhamos se q - 2, q - 4 ou
// q - 6 tambem foram primos. Como a distancia e no maximo 6, basta lembrar os tres ultimos
// primos, e o par que atravessa a fronteira de um segmento nao precisa de cuidado especial.
// Um par entra no marco x quando o MAIOR dos dois e <= x, que e o "abaixo de x" da OEIS.

import { varre } from './crivo.js'

export function marcosDecimais (k) {
  const xs = []
  for (let i = 1; i <= k; i++) xs.push(10 ** i)
  return xs
}

// Soma com compensacao de Kahan: sao dezenas de milhoes de parcelas pequenas.
class Soma {
  constructor () { this.s = 0; this.c = 0 }
  mais (v) {
    const y = v - this.c
    const t = this.s + y
    this.c = (t - this.s) - y
    this.s = t
  }
}

export function pares (marcos) {
  const fim = marcos[marcos.length - 1]
  const saida = []
  let i = 0
  let pi = 1 // o 2
  const cont = { 2: 0, 4: 0, 6: 0 }
  const brun = new Soma()
  let a = 0; let b = 0; let c = 2 // os tres ultimos primos (c e o mais recente)
  const fecha = () => {
    saida.push({ x: marcos[i], pi, gemeos: cont[2], primos4: cont[4], sexy: cont[6], brun: brun.s })
    i++
  }
  varre(fim + 1, (lo, primo, n) => {
    for (let k = 0; k < n; k++) {
      if (!primo[k]) continue
      const q = lo + 2 * k + 1
      while (i < marcos.length && q > marcos[i]) fecha()
      if (i === marcos.length) return
      pi++
      if (c === q - 2 || b === q - 2) { cont[2]++; brun.mais(1 / (q - 2) + 1 / q) }
      if (c === q - 4 || b === q - 4 || a === q - 4) cont[4]++
      if (c === q - 6 || b === q - 6 || a === q - 6) cont[6]++
      a = b; b = c; c = q
    }
  })
  while (i < marcos.length) fecha()
  return saida
}

// A corrida entre os gemeos (d = 2) e os primos a distancia 4, primo por primo ate `fim`.
// A diferenca D = gemeos - primos4 muda a cada par fechado; uma troca de lider e quando D
// passa de positivo para negativo ou o contrario (o zero e empate e nao troca ninguem).
export function corrida (fim) {
  let g = 0; let q = 0; let sinal = 0; let trocas = 0; let ultima = 0
  let maxG = 0; let maxQ = 0; let ondeG = 0; let ondeQ = 0
  let a = 0; let b = 0; let c = 2
  varre(fim + 1, (lo, primo, n) => {
    for (let k = 0; k < n; k++) {
      if (!primo[k]) continue
      const v = lo + 2 * k + 1
      if (v > fim) return
      if (c === v - 2 || b === v - 2) g++
      if (c === v - 4 || b === v - 4 || a === v - 4) q++
      a = b; b = c; c = v
      const d = g - q
      if (d > maxG) { maxG = d; ondeG = v }
      if (-d > maxQ) { maxQ = -d; ondeQ = v }
      const s = Math.sign(d)
      if (s !== 0 && s !== sinal) {
        if (sinal !== 0) { trocas++; ultima = v }
        sinal = s
      }
    }
  })
  return { trocas, ultima, lider: sinal > 0 ? 'gemeos' : 'primos4', maxG, ondeG, maxQ, ondeQ }
}
