// As contas que viram tabela no README.

import { pares, marcosDecimais } from './gemeos.js'
import { primosAte } from './crivo.js'

// A constante dos primos gemeos, C2 = produto sobre os primos impares de p(p - 2)/(p - 1)^2,
// calculada aqui e nao copiada. A cauda acima de L e aproximada por exp(-1/(L ln L)),
// que e o que sobra de exp(-soma de 1/p^2) para p > L.
export function constanteGemeos (L = 1e7) {
  let ln = 0
  for (const p of primosAte(L)) {
    if (p === 2) continue
    ln += Math.log1p(-1 / ((p - 1) * (p - 1)))
  }
  return Math.exp(ln - 1 / (L * Math.log(L)))
}

// Li2(x) = integral de 2 a x de dt / ln(t)^2, por Simpson em u = ln t (o integrando vira e^u / u^2).
export function li2 (x, passos = 200000) {
  const a = Math.log(2); const b = Math.log(x)
  const h = (b - a) / passos
  const f = u => Math.exp(u) / (u * u)
  let s = f(a) + f(b)
  for (let i = 1; i < passos; i++) s += (i % 2 ? 4 : 2) * f(a + i * h)
  return s * h / 3
}

// Uma linha por potencia de 10: as contagens, a previsao de Hardy e Littlewood (2 C2 Li2(x)),
// o erro relativo dela, e a soma de Brun com e sem a correcao de cauda 4 C2 / ln x.
export function decadas (k) {
  const C2 = constanteGemeos()
  return pares(marcosDecimais(k)).map(l => {
    const hl = 2 * C2 * li2(l.x)
    return {
      ...l,
      hl: Math.round(hl),
      erroHL: (hl - l.gemeos) / l.gemeos,
      brunCorrigido: l.brun + 4 * C2 / Math.log(l.x)
    }
  })
}
