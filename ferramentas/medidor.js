// Imprime as tabelas do README. Uso:
//   node ferramentas/medidor.js decadas 10     contagens, Hardy-Littlewood e Brun ate 10^10
//   node ferramentas/medidor.js corrida 9      gemeos contra primos a distancia 4 ate 10^9
//   node ferramentas/medidor.js constante      a constante dos gemeos, calculada
import { decadas, constanteGemeos } from '../src/medidas.js'
import { corrida } from '../src/gemeos.js'

const [qual = 'decadas', arg = '9'] = process.argv.slice(2)
const t = Date.now()
const br = n => n.toLocaleString('pt-BR')

if (qual === 'decadas') {
  console.log('x | primos | gemeos | distancia 4 | distancia 6 | Hardy-Littlewood | erro | Brun | Brun + 4C2/ln x')
  for (const l of decadas(Number(arg))) {
    console.log(['10^' + Math.round(Math.log10(l.x)), br(l.pi), br(l.gemeos), br(l.primos4), br(l.sexy), br(l.hl),
      (100 * l.erroHL).toFixed(3) + '%', l.brun.toFixed(9), l.brunCorrigido.toFixed(9)].join(' | '))
  }
} else if (qual === 'corrida') {
  const r = corrida(10 ** Number(arg))
  console.log(JSON.stringify(r))
} else if (qual === 'constante') {
  console.log('C2 =', constanteGemeos().toFixed(12))
} else {
  console.log('tabela desconhecida:', qual)
  process.exit(1)
}
console.log('(' + ((Date.now() - t) / 1000).toFixed(1) + ' s)')
