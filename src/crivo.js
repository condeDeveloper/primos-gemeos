// Crivo de Eratostenes segmentado, so com os impares.
//
// Cada segmento cobre `TAM` impares, mais uma borda de `BORDA` numeros depois do fim,
// para que um par (p, p + d) com d <= BORDA possa ser conferido sem olhar o segmento
// seguinte. A borda e crivada junto: e so um pedaco a mais do mesmo segmento.

export const TAM = 1 << 18 // impares por segmento (cobre 2^19 numeros)
export const BORDA = 8

// Primos ate `lim` pelo crivo simples (para crivar os segmentos).
export function primosAte (lim) {
  const marca = new Uint8Array(lim + 1)
  const ps = []
  for (let i = 2; i <= lim; i++) {
    if (marca[i]) continue
    ps.push(i)
    for (let j = i * i; j <= lim; j += i) marca[j] = 1
  }
  return ps
}

// Chama `visita(lo, primo, n)` para cada segmento [lo, hi) de 0 ate `fim`, onde
// `primo[k]` diz se lo + 2k + 1 e primo (k de 0 ate n + BORDA / 2 - 1) e `n` e quantos
// impares do segmento pertencem a ele de verdade. O 2 fica por conta de quem chama.
export function varre (fim, visita) {
  const raiz = Math.floor(Math.sqrt(fim + BORDA)) + 1
  const ps = primosAte(raiz).slice(1) // sem o 2
  const largura = TAM + BORDA / 2
  const primo = new Uint8Array(largura)
  for (let lo = 0; lo < fim; lo += 2 * TAM) {
    const n = Math.min(TAM, Math.ceil((fim - lo) / 2)) // impares lo+1, lo+3, ... < fim
    primo.fill(1)
    const topo = lo + 2 * largura // exclusivo
    for (const p of ps) {
      const pp = p * p
      if (pp >= topo) break
      // primeiro multiplo impar de p que seja >= max(pp, lo + 1)
      let m = Math.max(pp, Math.ceil((lo + 1) / p) * p)
      if ((m & 1) === 0) m += p
      for (let k = (m - lo - 1) >> 1; k < largura; k += p) primo[k] = 0
    }
    if (lo === 0) primo[0] = 0 // o 1 nao e primo
    visita(lo, primo, n)
  }
}
