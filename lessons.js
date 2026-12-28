const lessons = [
  {
    id: 'potenciacao',
    track: 'base',
    badge: '2³ = 8',
    title: 'Potenciação: como fazer',
    desc: 'Base, expoente zero, número negativo e atalhos rápidos.',
    keywords: 'potencia potenciacao expoente base quadrado cubo negativo zero',
    summary5s: 'Multiplicar a <span class="text-blue-600 font-bold">base</span> por ela mesma o número de vezes que o <span class="text-emerald-600 font-bold">expoente</span> mandar.',
    formulaHtml: `<span class="text-blue-600">2</span><sup class="text-emerald-600">3</sup> = <span class="text-blue-600">2</span> × <span class="text-blue-600">2</span> × <span class="text-blue-600">2</span> = <span class="text-indigo-600">8</span>`,
    legend: 'Azul: Base (quem se repete) • Verde: Expoente (quantas vezes) • Roxo: Potência (resultado)',
    examples: [
      { q: '3⁴', steps: ['Repete o 3 quatro vezes: 3 × 3 × 3 × 3', '3 × 3 = 9 e 9 × 9 = 81'], a: '81' },
      { q: '7⁰', steps: ['Regra de ouro: todo número diferente de zero elevado a 0 vale 1.'], a: '1' },
      { q: '(-2)³', steps: ['(-2) × (-2) × (-2)', 'Sinal: (-) × (-) = (+), e (+) × (-) = (-)'], a: '-8' }
    ],
    shortcuts: [
      'Expoente 0 → sempre dá 1 (desde que a base ≠ 0).',
      'Base negativa com expoente par → positivo; ímpar → negativo.',
      'Expoente negativo → inverte a fração e deixa o expoente positivo.'
    ],
    quizzes: [
      { q: 'Quanto é 5²?', a: '25 (5 × 5)' },
      { q: 'Quanto é (-3)²?', a: '9 (par dá positivo)' },
      { q: 'Quanto é 10⁰?', a: '1' }
    ],
    simType: 'power'
  },
  {
    id: 'radiciacao',
    track: 'base',
    badge: '√16 = 4',
    title: 'Radiciação (raízes): como resolver',
    desc: 'A operação inversa da potência explicada de um jeito simples.',
    keywords: 'raiz radiciacao quadrada cubica indice radicando fatorar',
    summary5s: 'Achar qual número, multiplicado por ele mesmo, dá o <span class="text-indigo-600 font-bold">radicando</span> debaixo da raiz.',
    formulaHtml: `<sup class="text-emerald-600 text-2xl">2</sup>√<span class="text-indigo-600">16</span> = <span class="text-blue-600">4</span> <span class="text-base text-slate-500 ml-2">(pois 4² = 16)</span>`,
    legend: 'Verde: Índice • Roxo: Radicando (número dentro) • Azul: Raiz (resposta)',
    examples: [
      { q: '√49', steps: ['Qual número × ele mesmo dá 49?', '7 × 7 = 49'], a: '7' },
      { q: '∛27', steps: ['Qual número multiplicado 3 vezes dá 27?', '3 × 3 × 3 = 27'], a: '3' },
      { q: '√(9 × 16)', steps: ['Pode separar: √9 × √16', '3 × 4 = 12'], a: '12' }
    ],
    shortcuts: [
      'Quando não aparece índice na raiz, ele é 2 (raiz quadrada).',
      'Decore os quadrados de 1 a 12 (1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144).',
      'Raiz de multiplicação pode virar multiplicação de raízes.'
    ],
    quizzes: [
      { q: 'Quanto é √81?', a: '9' },
      { q: 'Quanto é ∛8?', a: '2 (2 × 2 × 2 = 8)' },
      { q: 'Quanto é √100?', a: '10' }
    ],
    simType: 'root'
  },
  {
    id: 'equacao1',
    track: 'base',
    badge: '2x + 4 = 10',
    title: 'Equação do 1º grau: como resolver',
    desc: 'Passo a passo visual para isolar o x sem errar sinal.',
    keywords: 'equacao primeiro grau x isolar sinal balanca resolver',
    summary5s: 'Pense numa <strong>balança</strong>: o <span class="text-blue-600 font-bold">x</span> quer ficar sozinho. Quem muda de lado do <span class="text-coral font-bold">=</span> troca o sinal.',
    formulaHtml: `<span class="text-blue-600">2x</span> + <span class="text-emerald-600">4</span> = <span class="text-indigo-600">10</span> → <span class="text-blue-600">x</span> = <span class="text-indigo-600">3</span>`,
    legend: '1º tira o +4 (vira -4) • 2º tira o ×2 (vira ÷2)',
    diagramHtml: `
      <div class="grid grid-cols-3 gap-2 text-center text-sm font-mono">
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="text-[11px] font-sans font-bold text-slate-400 mb-1">PASSO 1</div>
          <div>2x + 4 = 10</div>
          <div class="text-xs text-coral font-sans mt-1">−4 dos dois lados</div>
        </div>
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="text-[11px] font-sans font-bold text-slate-400 mb-1">PASSO 2</div>
          <div>2x = 6</div>
          <div class="text-xs text-blue-600 font-sans mt-1">÷2 dos dois lados</div>
        </div>
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
          <div class="text-[11px] font-sans font-bold text-emeraldBrand mb-1">RESULTADO</div>
          <div class="font-bold text-navy text-base">x = 3</div>
          <div class="text-xs text-slate-600 font-sans mt-1">2·3 + 4 = 10 ✓</div>
        </div>
      </div>`,
    examples: [
      { q: 'x + 7 = 15', steps: ['Tire 7 dos dois lados: x = 15 − 7'], a: 'x = 8' },
      { q: '2x + 4 = 10', steps: ['2x = 10 − 4 → 2x = 6', 'x = 6 ÷ 2'], a: 'x = 3' },
      { q: '5x − 3 = 2x + 9', steps: ['Junta x: 5x − 2x = 9 + 3', '3x = 12 → x = 4'], a: 'x = 4' }
    ],
    shortcuts: [
      'Soma (+) vira subtração (−) ao atravessar o =.',
      'Multiplicação (×) vira divisão (÷) ao atravessar o =.',
      'Sempre confira substituindo o x no início.'
    ],
    quizzes: [
      { q: 'x − 5 = 9', a: 'x = 14' },
      { q: '3x = 21', a: 'x = 7' },
      { q: '2x − 1 = 5', a: 'x = 3' }
    ],
    simType: 'none'
  },
  {
    id: 'sistemas',
    track: 'base',
    badge: 'x + y = 7',
    title: 'Sistemas de equações: como resolver',
    desc: 'Cancele uma letra somando as linhas como numa conta normal.',
    keywords: 'sistema equacoes adicao substituicao x y duas variaveis',
    summary5s: 'Alinhe <span class="text-blue-600 font-bold">x</span> embaixo de <span class="text-blue-600 font-bold">x</span> e <span class="text-emerald-600 font-bold">y</span> embaixo de <span class="text-emerald-600 font-bold">y</span>. Se tiver sinais opostos, some para cortar.',
    formulaHtml: `x + y = 7 &nbsp;+&nbsp; x − y = 3 &nbsp;→&nbsp; 2x = 10`,
    legend: '+y e −y se cancelam (viram 0)',
    diagramHtml: `
      <div class="max-w-sm mx-auto font-mono text-sm bg-white p-4 rounded-xl border border-slate-200 space-y-1">
        <div class="flex justify-between"><span>x</span><span class="text-emerald-600 font-bold">+ y</span><span>= 7</span></div>
        <div class="flex justify-between border-b-2 border-navy pb-2"><span>x</span><span class="text-coral font-bold">− y</span><span>= 3</span></div>
        <div class="flex justify-between pt-2 font-bold text-navy"><span>2x</span><span class="text-slate-400">0</span><span>= 10 → x = 5</span></div>
      </div>`,
    examples: [
      { q: 'x + y = 7 e x − y = 3', steps: ['Soma vertical: 2x = 10 → x = 5', 'Volta: 5 + y = 7 → y = 2'], a: 'x = 5, y = 2' },
      { q: 'y = 2x e x + y = 12', steps: ['Troca y: x + 2x = 12 → x = 4', 'y = 2 × 4'], a: 'x = 4, y = 8' },
      { q: '2x + y = 10 e x + y = 6', steps: ['Subtrai de cima para baixo: x = 4', '4 + y = 6 → y = 2'], a: 'x = 4, y = 2' }
    ],
    shortcuts: [
      '+y com −y → some as equações.',
      'Letra já isolada → substitua direto.',
      'Achou uma letra, jogue na conta mais simples para achar a outra.'
    ],
    quizzes: [
      { q: 'x + y = 10 e x − y = 4 → x =', a: '7' },
      { q: 'No mesmo sistema → y =', a: '3' },
      { q: 'y = 3x e x = 2 → y =', a: '6' }
    ],
    simType: 'none'
  },
  {
    id: 'porcentagem',
    track: 'base',
    badge: '20% = 0,2',
    title: 'Porcentagem: como calcular',
    desc: 'Truque dos 10%, regra de três, aumento e desconto rápido.',
    keywords: 'porcentagem porcento desconto aumento 10% regra de tres calculo mental',
    summary5s: '<strong>"Por cento"</strong> significa <strong>dividido por 100</strong>. Ache <span class="text-emerald-600 font-bold">10%</span> andando uma vírgula para a esquerda.',
    formulaHtml: `<span class="text-blue-600">20%</span> de <span class="text-indigo-600">150</span> = 0,20 × 150 = <span class="text-emerald-600">30</span>`,
    legend: 'Azul: Taxa (%) • Roxo: Valor total • Verde: Parte encontrada',
    examples: [
      { q: '15% de 200 (Truque dos 10%)', steps: ['10% de 200 = 20 (anda a vírgula)', '5% é metade de 10% → 10', 'Soma: 20 + 10'], a: '30' },
      { q: 'Desconto de 20% em R$ 80', steps: ['10% de 80 = 8 → 20% = 16', '80 - 16 = 64 (ou 80 × 0,8)'], a: 'R$ 64' },
      { q: 'Aumento de 10% em R$ 50', steps: ['10% de 50 = 5', '50 + 5 = 55 (ou 50 × 1,1)'], a: 'R$ 55' }
    ],
    shortcuts: [
      '10% → ande 1 casa para a esquerda; 1% → ande 2 casas.',
      'Desconto de X% → multiplique por (1 - X/100). Ex: -20% = × 0,80.',
      'Aumento de X% → multiplique por (1 + X/100). Ex: +10% = × 1,10.'
    ],
    quizzes: [
      { q: 'Quanto é 10% de 350?', a: '35' },
      { q: 'Quanto é 25% de 80?', a: '20 (é um quarto de 80)' },
      { q: 'R$ 100 com 15% de desconto fica quanto?', a: 'R$ 85' }
    ],
    simType: 'percent'
  },
  {
    id: 'fracoes',
    track: 'base',
    badge: '½ + ¼',
    title: 'Operações com frações: como resolver',
    desc: 'Soma, multiplicação e divisão com frações em pé, do jeito certo.',
    keywords: 'fracao fracoes soma subtracao multiplicacao divisao mmc denominador numerador',
    summary5s: 'Em cima é <strong>parte</strong>, embaixo é o <strong>todo</strong>. Para somar com bases diferentes, iguale embaixo; para multiplicar, vá reto.',
    formulaHtml: `<span class="frac text-blue-600"><span>1</span><span>2</span></span> + <span class="frac text-emerald-600"><span>1</span><span>4</span></span> = <span class="frac text-indigo-600"><span>3</span><span>4</span></span>`,
    legend: 'Numerador em cima • Denominador embaixo',
    diagramHtml: `
      <div class="grid grid-cols-3 gap-3 text-center text-xs">
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="font-bold text-navy mb-1">Soma (base igual)</div>
          <div class="h-4 rounded bg-slate-100 overflow-hidden flex mb-1">
            <div class="w-1/4 bg-emeraldBrand"></div>
            <div class="w-2/4 bg-blue-500"></div>
          </div>
          <span class="frac"><span>1</span><span>4</span></span> + <span class="frac"><span>2</span><span>4</span></span> = <span class="frac"><span>3</span><span>4</span></span>
        </div>
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="font-bold text-navy mb-1">Multiplicação (reto)</div>
          <div class="py-1 font-mono"><span class="frac"><span>2</span><span>3</span></span> × <span class="frac"><span>4</span><span>5</span></span> = <span class="frac"><span>8</span><span>15</span></span></div>
        </div>
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="font-bold text-navy mb-1">Divisão (inverte 2ª)</div>
          <div class="py-1 font-mono"><span class="frac"><span>3</span><span>4</span></span> ÷ <span class="frac"><span>1</span><span>2</span></span> = <span class="frac"><span>3</span><span>4</span></span> × <span class="frac"><span>2</span><span>1</span></span></div>
        </div>
      </div>`,
    examples: [
      { q: '<span class="frac"><span>1</span><span>2</span></span> + <span class="frac"><span>1</span><span>3</span></span>', steps: ['Base comum 6: <span class="frac"><span>3</span><span>6</span></span> + <span class="frac"><span>2</span><span>6</span></span>'], a: '<span class="frac"><span>5</span><span>6</span></span>' },
      { q: '<span class="frac"><span>2</span><span>3</span></span> × <span class="frac"><span>4</span><span>5</span></span>', steps: ['Cima 2×4 = 8', 'Baixo 3×5 = 15'], a: '<span class="frac"><span>8</span><span>15</span></span>' },
      { q: '<span class="frac"><span>3</span><span>4</span></span> ÷ <span class="frac"><span>1</span><span>2</span></span>', steps: ['Multiplica pelo inverso: <span class="frac"><span>3</span><span>4</span></span> × <span class="frac"><span>2</span><span>1</span></span> = <span class="frac"><span>6</span><span>4</span></span>'], a: '<span class="frac"><span>3</span><span>2</span></span>' }
    ],
    shortcuts: [
      'Denominadores iguais → soma só em cima.',
      'Denominadores diferentes → ache MMC ou base comum.',
      'Divisão → copia a 1ª e inverte a 2ª.'
    ],
    quizzes: [
      { q: '<span class="frac"><span>1</span><span>4</span></span> + <span class="frac"><span>2</span><span>4</span></span>', a: '3/4' },
      { q: '<span class="frac"><span>1</span><span>2</span></span> × <span class="frac"><span>3</span><span>5</span></span>', a: '3/10' },
      { q: '<span class="frac"><span>1</span><span>2</span></span> ÷ <span class="frac"><span>1</span><span>4</span></span>', a: '2' }
    ],
    simType: 'fraction'
  },
  {
    id: 'regra-de-tres',
    track: 'base',
    badge: '2 → 10 | 5 → x',
    title: 'Regra de três simples',
    desc: 'Compare duas grandezas em colunas e ache o x sem decorar fórmula.',
    keywords: 'regra de tres simples proporcao direta inversa cruzado grandeza',
    summary5s: 'Mesma unidade na mesma coluna. Se <strong>sobe junto</strong> (direta), <span class="text-emerald-600 font-bold">multiplique em cruz</span>.',
    formulaHtml: `<span class="frac text-blue-600"><span>2</span><span>5</span></span> = <span class="frac text-emerald-600"><span>10</span><span>x</span></span> → 2x = 50`,
    legend: 'Coluna 1: quantidade • Coluna 2: preço/tempo',
    diagramHtml: `
      <div class="max-w-md mx-auto grid grid-cols-3 items-center text-center font-mono text-sm bg-white p-4 rounded-xl border border-slate-200">
        <div class="space-y-2">
          <div class="text-[11px] font-sans text-slate-400">CADERNOS</div>
          <div class="font-bold text-blue-600">2</div>
          <div class="font-bold text-blue-600">5</div>
        </div>
        <div class="text-coral font-bold text-lg">✕</div>
        <div class="space-y-2">
          <div class="text-[11px] font-sans text-slate-400">PREÇO (R$)</div>
          <div class="font-bold text-emeraldBrand">10</div>
          <div class="font-bold text-indigo-600">x</div>
        </div>
      </div>`,
    examples: [
      { q: '2 cadernos = R$ 10 → 5 cadernos = x', steps: ['Direta: 2·x = 5·10', '2x = 50 → x = 25'], a: 'R$ 25' },
      { q: '60 km/h (4h) → 120 km/h (x)', steps: ['Inversa: 120·x = 60·4', 'x = 240 ÷ 120'], a: '2 horas' },
      { q: '3 folhas/s → 5s', steps: ['Direta: x = 3·5'], a: '15 folhas' }
    ],
    shortcuts: [
      'Mais = mais ou menos = menos → cruz (X).',
      'Mais = menos → linha reta.',
      'Confira se a resposta faz sentido na vida real.'
    ],
    quizzes: [
      { q: '4 pães = R$ 6 → 8 pães =', a: 'R$ 12' },
      { q: '2 pedreiros = 10 dias → 4 =', a: '5 dias' },
      { q: '5 L = 2 baldes → 6 baldes =', a: '15 L' }
    ],
    simType: 'rule3'
  },
  {
    id: 'produtos-notaveis',
    track: 'base',
    badge: '(a + b)²',
    title: 'Produtos notáveis: quadrado da soma',
    desc: 'Por que (a + b)² nunca é a² + b² — explicado de um jeito que não esquece.',
    keywords: 'produtos notaveis quadrado da soma diferenca binomio fatoracao',
    summary5s: 'Não esqueça o termo do meio! Ele é <strong>duas vezes o primeiro pelo segundo</strong> (<span class="text-emerald-600 font-bold">2ab</span>).',
    formulaHtml: `(<span class="text-blue-600">a</span> + <span class="text-indigo-600">b</span>)² = <span class="text-blue-600">a²</span> + <span class="text-emerald-600">2ab</span> + <span class="text-indigo-600">b²</span>`,
    legend: 'Azul: 1º termo • Roxo: 2º termo • Verde: O dobro do primeiro × o segundo',
    examples: [
      { q: '(x + 3)²', steps: ['1º ao quadrado: x²', '+ 2 × x × 3 = 6x', '+ 2º ao quadrado: 3² = 9'], a: 'x² + 6x + 9' },
      { q: '(x - 5)²', steps: ['1º ao quadrado: x²', '- 2 × x × 5 = -10x', '+ 2º ao quadrado: (-5)² = +25'], a: 'x² - 10x + 25' },
      { q: '(x + 4)(x - 4)', steps: ['Diferença de quadrados: não tem termo do meio!', 'x² - 4²'], a: 'x² - 16' }
    ],
    shortcuts: [
      '(a + b)² → todos os sinais são (+): a² + 2ab + b².',
      '(a - b)² → só o sinal do meio é (-): a² - 2ab + b².',
      '(a + b)(a - b) → o meio some: fica só a² - b².'
    ],
    quizzes: [
      { q: 'Expanda: (x + 2)²', a: 'x² + 4x + 4' },
      { q: 'Expanda: (x - 1)²', a: 'x² - 2x + 1' },
      { q: 'Expanda: (x + 3)(x - 3)', a: 'x² - 9' }
    ],
    simType: 'none'
  },
  {
    id: 'pitagoras',
    track: 'base',
    badge: 'a² = b² + c²',
    title: 'Teorema de Pitágoras',
    desc: 'A relação dos lados de um triângulo retângulo (com ângulo de 90°).',
    keywords: 'pitagoras triangulo retangulo hipotenusa cateto geometria',
    summary5s: 'Em todo <strong>triângulo retângulo</strong> (90°), o quadrado da <span class="text-coral font-bold">hipotenusa (a)</span> é igual à soma dos quadrados dos <span class="text-blue-600 font-bold">catetos (b e c)</span>.',
    formulaHtml: `<span class="text-coral">a²</span> = <span class="text-blue-600">b²</span> + <span class="text-emerald-600">c²</span>`,
    legend: 'a = hipotenusa (maior lado, oposto ao 90°) • b e c = catetos',
    diagramHtml: `
      <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
        <svg class="w-48 h-36 shrink-0" viewBox="0 0 220 160" fill="none" aria-label="Triângulo retângulo">
          <polygon points="30,130 175,130 30,30" fill="#009E7A" fill-opacity="0.12" stroke="#211D47" stroke-width="3"/>
          <rect x="30" y="114" width="16" height="16" stroke="#211D47" stroke-width="2" fill="none"/>
          <text x="98" y="150" fill="#211D47" font-size="14" font-weight="bold">b (cateto)</text>
          <text x="4" y="84" fill="#211D47" font-size="14" font-weight="bold">c</text>
          <text x="118" y="72" fill="#FF6B6B" font-size="14" font-weight="bold">a (hip.)</text>
        </svg>
        <div class="text-sm text-slate-700 space-y-1 max-w-xs">
          <p><strong>Triângulo retângulo</strong> tem um canto de <strong>90°</strong> (o quadradinho).</p>
          <p>Ex.: 3² + 4² = 9 + 16 = 25 → <strong>a = 5</strong>.</p>
        </div>
      </div>`,
    examples: [
      { q: 'Triângulo com catetos 3 e 4', steps: ['a² = 3² + 4² = 25', 'a = √25'], a: '5' },
      { q: 'Triângulo com catetos 6 e 8', steps: ['a² = 36 + 64 = 100', 'a = √100'], a: '10' },
      { q: 'Hipotenusa 13, cateto 5', steps: ['c² = 13² − 5² = 144', 'c = √144'], a: '12' }
    ],
    shortcuts: [
      'Só funciona em triângulo com 90°.',
      'Trios clássicos: (3, 4, 5) e (5, 12, 13).',
      'Achando hipotenusa? Soma. Achando cateto? Subtrai.'
    ],
    quizzes: [
      { q: 'Catetos 3 e 4 → hipotenusa =', a: '5' },
      { q: 'Hipotenusa 10, cateto 6 → outro =', a: '8' },
      { q: 'Catetos 9 e 12 → hipotenusa =', a: '15' }
    ],
    simType: 'pythagoras'
  },
  {
    id: 'logaritmo',
    track: 'adv',
    badge: 'log₂ 8 = 3',
    title: 'Logaritmo: como fazer',
    desc: 'Descubra o expoente escondido em 5 segundos.',
    keywords: 'log logaritmo base logaritmando expoente',
    summary5s: 'Logaritmo responde a uma pergunta só: <strong>a <span class="text-blue-600">base</span> elevada a QUANTO dá o <span class="text-indigo-600">alvo</span>?</strong>',
    formulaHtml: `log<sub class="text-blue-600">2</sub> <span class="text-indigo-600">8</span> = <span class="text-emerald-600">3</span> <span class="text-base text-slate-500 ml-2">(pois 2³ = 8)</span>`,
    legend: 'Azul: Base • Roxo: Logaritmando (alvo) • Verde: Resultado (expoente)',
    examples: [
      { q: 'log₂ 16', steps: ['2 elevado a quanto dá 16?', '2 × 2 × 2 × 2 = 16 (4 vezes)'], a: '4' },
      { q: 'log₁₀ 1000', steps: ['10 elevado a quanto dá 1000?', 'Conte os zeros: 3 zeros'], a: '3' },
      { q: 'log₅ 1', steps: ['5 elevado a quanto dá 1?', 'Qualquer base ≠ 0 elevada a 0 dá 1'], a: '0' }
    ],
    shortcuts: [
      'log de 1 em qualquer base = 0.',
      'log quando a base = alvo (ex: log₇ 7) = 1.',
      'Sem base escrita? A base é 10.'
    ],
    quizzes: [
      { q: 'Quanto é log₂ 8?', a: '3' },
      { q: 'Quanto é log₃ 9?', a: '2' },
      { q: 'Quanto é log₁₀ 100?', a: '2' }
    ],
    simType: 'log'
  },
  {
    id: 'log-prop',
    track: 'adv',
    badge: 'log(a·b)',
    title: 'Propriedades do Logaritmo',
    desc: 'Multiplicação vira soma, divisão vira subtração e regra do tombamento.',
    keywords: 'propriedades logaritmo tombamento soma subtracao mudanca base',
    summary5s: 'Logaritmos transformam contas difíceis em fáceis: <strong>× vira +</strong>, <strong>÷ vira -</strong> e <strong>expoente tomba para a frente</strong>.',
    formulaHtml: `log(<span class="text-blue-600">a</span>·<span class="text-indigo-600">b</span>) = log <span class="text-blue-600">a</span> + log <span class="text-indigo-600">b</span>`,
    legend: 'Azul e Roxo: Fatores • Verde: Expoente que tomba',
    examples: [
      { q: 'log₂ (4 × 8)', steps: ['Separe em soma: log₂ 4 + log₂ 8', '2 + 3 = 5'], a: '5' },
      { q: 'log₃ (27 ÷ 3)', steps: ['Separe em subtração: log₃ 27 - log₃ 3', '3 - 1 = 2'], a: '2' },
      { q: 'log₂ (8⁵)', steps: ['Tombamento: 5 × log₂ 8', '5 × 3 = 15'], a: '15' }
    ],
    shortcuts: [
      'Multiplicação dentro do log → soma fora.',
      'Divisão dentro do log → subtração fora.',
      'Expoente dentro do log → tomba multiplicando na frente.'
    ],
    quizzes: [
      { q: 'log(a · b) é igual a...', a: 'log a + log b' },
      { q: 'log(10²) usando tombamento:', a: '2 · log 10 = 2' },
      { q: 'log(a ÷ b) é igual a...', a: 'log a - log b' }
    ],
    simType: 'none'
  },
  {
    id: 'funcao-afim',
    track: 'adv',
    badge: 'f(x) = ax + b',
    title: 'Função do 1º grau: reta, a e b',
    desc: 'Como ler a inclinação e onde a reta corta o eixo y em segundos.',
    keywords: 'funcao primeiro grau afim reta coeficiente angular linear grafico',
    summary5s: 'No gráfico é sempre uma <strong>reta</strong>. O <span class="text-blue-600 font-bold">a</span> diz se sobe ou desce; o <span class="text-emerald-600 font-bold">b</span> é onde ela corta o eixo <strong>y</strong>.',
    formulaHtml: `f(x) = <span class="text-blue-600">a</span>x + <span class="text-emerald-600">b</span>`,
    legend: 'a > 0 sobe • a < 0 desce • b = intercepto em y',
    diagramHtml: `
      <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
        <svg class="w-48 h-36 shrink-0" viewBox="0 0 220 150" fill="none" aria-label="Gráfico de função afim">
          <line x1="20" y1="125" x2="205" y2="125" stroke="#94a3b8" stroke-width="2"/>
          <line x1="45" y1="15" x2="45" y2="140" stroke="#94a3b8" stroke-width="2"/>
          <line x1="30" y1="120" x2="185" y2="25" stroke="#009E7A" stroke-width="3.5"/>
          <circle cx="45" cy="95" r="5" fill="#FF6B6B"/>
          <text x="56" y="99" fill="#FF6B6B" font-size="13" font-weight="bold">b (y na origem)</text>
          <text x="148" y="24" fill="#211D47" font-size="13" font-weight="bold">a &gt; 0 (sobe)</text>
        </svg>
        <div class="text-sm text-slate-700 space-y-1 max-w-xs">
          <p><strong>Raiz da função:</strong> faça <code>ax + b = 0</code> → <code>x = −b/a</code>.</p>
          <p>Ex.: <code>f(x) = 2x + 3</code> corta o eixo y em <strong>3</strong> e cresce.</p>
        </div>
      </div>`,
    examples: [
      { q: 'f(x) = 2x + 3 → f(4)', steps: ['Troca x por 4: 2·4 + 3 = 8 + 3'], a: '11' },
      { q: 'Zero de f(x) = 3x − 6', steps: ['3x − 6 = 0 → 3x = 6'], a: 'x = 2' },
      { q: 'f(x) = −x + 5 cresce ou desce?', steps: ['Olha o a: vale −1 (< 0)'], a: 'Decrescente' }
    ],
    shortcuts: [
      'a positivo = reta subindo; a negativo = reta descendo.',
      'Para achar onde corta o eixo y, basta calcular f(0) = b.',
      'Taxa de variação = Δy / Δx.'
    ],
    quizzes: [
      { q: 'Em f(x) = 5x − 2, onde corta o eixo y?', a: '−2' },
      { q: 'Em f(x) = −4x + 1, ela sobe ou desce?', a: 'Desce (a = −4)' },
      { q: 'Se f(x) = 2x + 1, quanto é f(0)?', a: '1' }
    ],
    simType: 'none'
  },
  {
    id: 'funcao-quadratica',
    track: 'adv',
    badge: 'Δ = b² − 4ac',
    title: 'Função quadrática e Bhaskara',
    desc: 'Concavidade da parábola, delta e raízes sem errar sinal.',
    keywords: 'funcao segundo grau quadratica parabola bhaskara delta vertice raizes',
    summary5s: 'O gráfico é uma <strong>parábola</strong>. Se <span class="text-blue-600 font-bold">a &gt; 0</span> abre pra cima (∪); o <span class="text-coral font-bold">Δ</span> diz quantas raízes existem.',
    formulaHtml: `x = <span class="frac text-navy"><span>−b ± √Δ</span><span>2a</span></span> &nbsp;|&nbsp; <span class="text-coral">Δ = b² − 4ac</span>`,
    legend: 'Δ > 0: 2 raízes • Δ = 0: 1 raiz • Δ < 0: nenhuma real',
    diagramHtml: `
      <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
        <svg class="w-48 h-36 shrink-0" viewBox="0 0 220 150" fill="none" aria-label="Parábola com raízes e vértice">
          <line x1="15" y1="105" x2="205" y2="105" stroke="#94a3b8" stroke-width="2"/>
          <path d="M 35 25 Q 110 185 185 25" stroke="#211D47" stroke-width="3.5" fill="none"/>
          <circle cx="66" cy="105" r="4.5" fill="#009E7A"/>
          <circle cx="154" cy="105" r="4.5" fill="#009E7A"/>
          <circle cx="110" cy="130" r="4.5" fill="#FF6B6B"/>
          <text x="56" y="122" fill="#009E7A" font-size="11" font-weight="bold">x₁</text>
          <text x="148" y="122" fill="#009E7A" font-size="11" font-weight="bold">x₂</text>
          <text x="122" y="136" fill="#FF6B6B" font-size="11" font-weight="bold">Vértice</text>
        </svg>
        <div class="text-sm text-slate-700 space-y-1 max-w-xs">
          <p><strong>Soma e produto</strong> salvam tempo na prova:</p>
          <p><code>x₁ + x₂ = −b/a</code> e <code>x₁ · x₂ = c/a</code>.</p>
        </div>
      </div>`,
    examples: [
      { q: 'x² − 5x + 6 = 0', steps: ['Δ = (−5)² − 4·1·6 = 25 − 24 = 1', 'x = (5 ± 1) / 2'], a: 'x = 3 e x = 2' },
      { q: 'Δ de 2x² + 4x + 2 = 0', steps: ['Δ = 4² − 4·2·2 = 16 − 16'], a: '0 (1 raiz)' },
      { q: 'Concavidade de −x² + 4x', steps: ['a = −1 (< 0)'], a: 'Para baixo (∩)' }
    ],
    shortcuts: [
      'Cuidado redobrado com o sinal de −b e de −4ac.',
      'Se Δ < 0, pare: não existe raiz real.',
      'Para valor máximo/mínimo, use o vértice (xᵥ = −b / 2a).'
    ],
    quizzes: [
      { q: 'Em x² − 9 = 0, quais são as raízes?', a: '3 e −3' },
      { q: 'Se Δ = −4, há raízes reais?', a: 'Não' },
      { q: 'Em x² − 7x + 10 = 0, qual a soma das raízes?', a: '7 (−b/a)' }
    ],
    simType: 'none'
  },
  {
    id: 'trigonometria',
    track: 'adv',
    badge: 'sen • cos • tg',
    title: 'Razões trigonométricas (triângulo retângulo)',
    desc: 'Quando usar seno, cosseno ou tangente sem confundir os lados.',
    keywords: 'trigonometria seno cosseno tangente cateto oposto adjacente hipotenusa',
    summary5s: 'Escolha a razão pelo ângulo θ: <strong>sen</strong> usa oposto/hip, <strong>cos</strong> usa adjacente/hip, <strong>tg</strong> usa oposto/adjacente.',
    formulaHtml: `sen = <span class="frac text-emerald-600"><span>op</span><span>hip</span></span> &nbsp; cos = <span class="frac text-blue-600"><span>adj</span><span>hip</span></span> &nbsp; tg = <span class="frac text-coral"><span>op</span><span>adj</span></span>`,
    legend: 'hip = maior lado (oposto ao 90°) • op = na frente de θ • adj = encostado em θ',
    diagramHtml: `
      <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
        <svg class="w-48 h-36 shrink-0" viewBox="0 0 220 155" fill="none" aria-label="Triângulo retângulo com ângulo theta">
          <polygon points="30,128 180,128 30,28" fill="#211D47" fill-opacity="0.06" stroke="#211D47" stroke-width="3"/>
          <rect x="30" y="112" width="16" height="16" stroke="#211D47" stroke-width="2" fill="none"/>
          <path d="M 152 128 A 28 28 0 0 0 144 106" stroke="#FF6B6B" stroke-width="2.5" fill="none"/>
          <text x="148" y="118" fill="#FF6B6B" font-size="13" font-weight="bold">θ</text>
          <text x="84" y="148" fill="#211D47" font-size="12" font-weight="bold">adjacente</text>
          <text x="4" y="82" fill="#009E7A" font-size="12" font-weight="bold">oposto</text>
          <text x="122" y="68" fill="#211D47" font-size="12" font-weight="bold">hipotenusa</text>
        </svg>
        <div class="text-sm text-slate-700 space-y-1 max-w-xs">
          <p><strong>Macete:</strong> SOH • CAH • TOA.</p>
          <p>Ângulos notáveis: 30°, 45° e 60°.</p>
        </div>
      </div>`,
    examples: [
      { q: 'Cateto oposto 3, hipotenusa 5 → sen θ', steps: ['sen θ = op / hip'], a: '<span class="frac"><span>3</span><span>5</span></span> (0,6)' },
      { q: 'Cateto adjacente 4, hipotenusa 5 → cos θ', steps: ['cos θ = adj / hip'], a: '<span class="frac"><span>4</span><span>5</span></span> (0,8)' },
      { q: 'Cateto oposto 6, adjacente 8 → tg θ', steps: ['tg θ = op / adj = 6/8'], a: '<span class="frac"><span>3</span><span>4</span></span>' }
    ],
    shortcuts: [
      'Não envolveu a hipotenusa no enunciado? Quase sempre é tangente.',
      'sen(30°) = cos(60°) = 1/2.',
      'tg(θ) = sen(θ) / cos(θ).'
    ],
    quizzes: [
      { q: 'Qual razão usa oposto e adjacente?', a: 'Tangente (tg)' },
      { q: 'Qual é o valor de sen(30°)?', a: '1/2 (0,5)' },
      { q: 'Qual razão tem hipotenusa no denominador?', a: 'Seno e cosseno' }
    ],
    simType: 'none'
  },
  {
    id: 'pa',
    track: 'adv',
    badge: 'aₙ = a₁ + (n−1)r',
    title: 'Progressão aritmética (PA)',
    desc: 'Soma e subtrai sempre o mesmo número (a razão r).',
    keywords: 'pa progressao aritmetica razao termo geral soma sequencia',
    summary5s: 'Cada termo nasce somando <span class="text-emerald-600 font-bold">r</span> ao anterior. Para achar qualquer termo, conte quantos pulos de <strong>r</strong> faltam (<strong>n − 1</strong>).',
    formulaHtml: `aₙ = <span class="text-blue-600">a₁</span> + (n − 1)·<span class="text-emerald-600">r</span>`,
    legend: 'a₁ = 1º termo • r = razão (a₂ − a₁) • n = posição',
    diagramHtml: `
      <div class="max-w-lg mx-auto font-mono text-sm bg-white p-4 rounded-xl border border-slate-200">
        <div class="flex flex-wrap items-center justify-center gap-2">
          <span class="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold">2</span>
          <span class="text-xs text-emeraldBrand font-bold">+3 →</span>
          <span class="px-3 py-1.5 rounded-lg bg-slate-100 text-navy font-bold">5</span>
          <span class="text-xs text-emeraldBrand font-bold">+3 →</span>
          <span class="px-3 py-1.5 rounded-lg bg-slate-100 text-navy font-bold">8</span>
          <span class="text-xs text-emeraldBrand font-bold">+3 →</span>
          <span class="px-3 py-1.5 rounded-lg bg-slate-100 text-navy font-bold">11</span>
        </div>
        <div class="text-center text-xs text-slate-500 font-sans mt-2">
          Soma dos n termos: Sₙ = <span class="frac text-navy"><span>(a₁ + aₙ) · n</span><span>2</span></span>
        </div>
      </div>`,
    examples: [
      { q: 'PA (2, 5, 8, ...): qual o 10º termo?', steps: ['r = 3; a₁₀ = 2 + (10 − 1)·3', '2 + 27'], a: '29' },
      { q: 'Razão de (20, 15, 10, ...)', steps: ['a₂ − a₁ = 15 − 20'], a: 'r = −5' },
      { q: 'Soma dos 5 primeiros de (1, 3, 5, 7, 9)', steps: ['(1 + 9) · 5 / 2 = 10 · 5 / 2'], a: '25' }
    ],
    shortcuts: [
      'Para achar r, sempre faça termo da frente menos o de trás.',
      'r > 0 = crescente; r < 0 = decrescente; r = 0 = constante.',
      'Na soma, pareie as pontas (1º com último).'
    ],
    quizzes: [
      { q: 'Em (4, 8, 12, ...), qual é a razão?', a: '4' },
      { q: 'Qual o 3º termo se a₁ = 10 e r = −2?', a: '6' },
      { q: 'Soma de (2, 4, 6)?', a: '12' }
    ],
    simType: 'none'
  },
  {
    id: 'mmc-mdc',
    track: 'base',
    badge: 'MMC • MDC',
    title: 'MMC e MDC: quando usar cada um',
    desc: 'Fatore junto uma vez só e descubra múltiplos comuns ou maior divisor.',
    keywords: 'mmc mdc minimo multiplo comum maximo divisor fatoracao primos',
    summary5s: '<strong>MMC</strong> junta na frente (ex.: frações e encontros). <strong>MDC</strong> divide em partes iguais do maior tamanho possível.',
    formulaHtml: `<span class="text-emerald-600">MMC</span> (multiplica tudo) &nbsp;|&nbsp; <span class="text-blue-600">MDC</span> (só quem divide todos)`,
    legend: 'Fatoração simultânea economiza tempo na prova',
    diagramHtml: `
      <div class="max-w-md mx-auto grid grid-cols-2 gap-3 text-center text-xs bg-white p-4 rounded-xl border border-slate-200">
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
          <div class="font-bold text-emeraldBrand mb-1">MMC (12 e 18)</div>
          <div class="font-mono text-navy">2² × 3² = 36</div>
          <div class="text-slate-600 mt-1">Ex.: reencontro de ônibus</div>
        </div>
        <div class="p-3 rounded-xl bg-blue-50 border border-blue-200">
          <div class="font-bold text-blue-600 mb-1">MDC (12 e 18)</div>
          <div class="font-mono text-navy">2 × 3 = 6</div>
          <div class="text-slate-600 mt-1">Ex.: maior pedaço igual</div>
        </div>
      </div>`,
    examples: [
      { q: 'MMC(6, 8)', steps: ['Múltiplos de 6: 6, 12, 18, 24...', 'Múltiplos de 8: 8, 16, 24...'], a: '24' },
      { q: 'MDC(12, 18)', steps: ['Divisores comuns: 1, 2, 3, 6'], a: '6' },
      { q: 'Fração 1/6 + 1/4', steps: ['Usa MMC(6, 4) = 12 para igualar embaixo'], a: '5/12' }
    ],
    shortcuts: [
      'Pediu "menor tempo/encontro junto" → MMC.',
      'Pediu "maior tamanho igual / sem sobra" → MDC.',
      'Números primos entre si (ex.: 4 e 9) → MDC = 1 e MMC = 4×9.'
    ],
    quizzes: [
      { q: 'Qual o MMC de 4 e 6?', a: '12' },
      { q: 'Qual o MDC de 15 e 20?', a: '5' },
      { q: 'Qual usa para somar frações de bases diferentes?', a: 'MMC' }
    ],
    simType: 'none'
  },
  {
    id: 'decimais-dizimas',
    track: 'base',
    badge: '0,333... = ⅓',
    title: 'Números decimais e dízimas periódicas',
    desc: 'Vírgula alinhada, multiplicação por 10/100 e como voltar para fração.',
    keywords: 'decimal decimais virgula dizima periodica geratriz',
    summary5s: 'Na soma e subtração, <strong>vírgula embaixo de vírgula</strong>. Na multiplicação, conte as casas decimais e devolva no final.',
    formulaHtml: `0,<span class="text-emerald-600 font-bold">3</span>33... = <span class="frac text-blue-600"><span>1</span><span>3</span></span> &nbsp;|&nbsp; 0,25 = <span class="frac text-indigo-600"><span>1</span><span>4</span></span>`,
    legend: 'Período = bloco que repete infinitamente',
    diagramHtml: `
      <div class="max-w-md mx-auto font-mono text-sm bg-white p-4 rounded-xl border border-slate-200 text-center space-y-1">
        <div class="text-xs font-sans text-slate-400">ATALHO DE DÍZIMA SIMPLES</div>
        <div>0,777... → <span class="frac text-emeraldBrand"><span>7</span><span>9</span></span></div>
        <div>0,1212... → <span class="frac text-blue-600"><span>12</span><span>99</span></span> = <span class="frac text-navy"><span>4</span><span>33</span></span></div>
      </div>`,
    examples: [
      { q: '1,25 + 0,8', steps: ['Alinha vírgula: 1,25 + 0,80'], a: '2,05' },
      { q: '0,4 × 0,3', steps: ['4 × 3 = 12', 'Soma 1 + 1 = 2 casas decimais'], a: '0,12' },
      { q: 'Fraçao geratriz de 0,555...', steps: ['Um algarismo repetindo → 5/9'], a: '5/9' }
    ],
    shortcuts: [
      'Complete com zeros à direita para não errar conta com vírgula.',
      'Multiplicar por 100 anda 2 casas para a direita.',
      'Dízima simples com 1 dígito repetindo: coloque sobre 9.'
    ],
    quizzes: [
      { q: 'Quanto é 2,5 − 0,75?', a: '1,75' },
      { q: '0,5 em fração irredutível?', a: '1/2' },
      { q: 'Quanto é 0,2 × 0,5?', a: '0,1 (0,10)' }
    ],
    simType: 'none'
  },
  {
    id: 'razao-proporcao',
    track: 'base',
    badge: 'a/b = c/d',
    title: 'Razão e proporção',
    desc: 'Comparação por divisão, escala de mapa e propriedade fundamental.',
    keywords: 'razao proporcao escala densidade velocidade media',
    summary5s: '<strong>Razão</strong> é uma divisão entre duas grandezas. <strong>Proporção</strong> é quando duas razões são iguais (produto dos meios = extremos).',
    formulaHtml: `<span class="frac text-blue-600"><span>a</span><span>b</span></span> = <span class="frac text-emerald-600"><span>c</span><span>d</span></span> → a·d = b·c`,
    legend: 'Atenção às unidades antes de dividir',
    examples: [
      { q: '180 km em 3 h (velocidade média)', steps: ['Razão distância / tempo: 180 / 3'], a: '60 km/h' },
      { q: 'Escala 1 : 1000 → 2 cm no mapa', steps: ['2 × 1000 = 2000 cm'], a: '20 m' },
      { q: 'x/6 = 2/3', steps: ['3x = 12 → x = 4'], a: '4' }
    ],
    shortcuts: [
      'Em escala, 1 : k significa 1 unidade no desenho = k na realidade.',
      'Converta tudo para a mesma unidade antes de montar a razão.',
      'Multiplique em cruz para achar termo faltante na proporção.'
    ],
    quizzes: [
      { q: 'Razão de 12 para 4?', a: '3' },
      { q: 'Se x/5 = 4/10, quanto vale x?', a: '2' },
      { q: 'Densidade: 500 g em 250 cm³?', a: '2 g/cm³' }
    ],
    simType: 'none'
  },
  {
    id: 'areas-planas',
    track: 'base',
    badge: 'A = b·h',
    title: 'Áreas de figuras planas',
    desc: 'Retângulo, triângulo, trapézio e círculo com desenho direto.',
    keywords: 'area areas geometria plana triangulo trapezio circulo pi raio',
    summary5s: 'Área mede o <strong>espaço por dentro</strong>. Triângulo é metade do retângulo; círculo usa <span class="text-blue-600 font-bold">πr²</span>.',
    formulaHtml: `Triângulo: <span class="frac text-emerald-600"><span>b · h</span><span>2</span></span> &nbsp;|&nbsp; Círculo: <span class="text-blue-600">πr²</span>`,
    legend: 'Altura (h) sempre faz 90° com a base (b)',
    diagramHtml: `
      <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
        <svg class="w-48 h-32 shrink-0" viewBox="0 0 220 130" fill="none" aria-label="Triângulo e círculo">
          <polygon points="15,110 115,110 55,25" fill="#009E7A" fill-opacity="0.15" stroke="#211D47" stroke-width="2.5"/>
          <line x1="55" y1="25" x2="55" y2="110" stroke="#FF6B6B" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="60" y="72" fill="#FF6B6B" font-size="12" font-weight="bold">h</text>
          <circle cx="170" cy="70" r="36" fill="#211D47" fill-opacity="0.08" stroke="#211D47" stroke-width="2.5"/>
          <line x1="170" y1="70" x2="206" y2="70" stroke="#009E7A" stroke-width="2.5"/>
          <text x="182" y="64" fill="#009E7A" font-size="12" font-weight="bold">r</text>
        </svg>
        <div class="text-sm text-slate-700 space-y-1 max-w-xs">
          <p><strong>Trapézio:</strong> <span class="frac"><span>(B + b) · h</span><span>2</span></span></p>
          <p><strong>Retângulo:</strong> base × altura.</p>
        </div>
      </div>`,
    examples: [
      { q: 'Triângulo: base 10, altura 6', steps: ['(10 × 6) / 2 = 60 / 2'], a: '30' },
      { q: 'Círculo de raio 3 (use π)', steps: ['π × 3²'], a: '9π' },
      { q: 'Quadrado de lado 7', steps: ['7 × 7'], a: '49' }
    ],
    shortcuts: [
      'Lado inclinado NÃO é altura.',
      'Diâmetro = 2 × raio (cuidado para não jogar o diâmetro direto em πr²).',
      'Unidade de área sempre leva quadrado (cm², m²).'
    ],
    quizzes: [
      { q: 'Área de retângulo 8 × 5?', a: '40' },
      { q: 'Área de triângulo base 6 e altura 4?', a: '12' },
      { q: 'Se o diâmetro é 10, qual o raio?', a: '5' }
    ],
    simType: 'none'
  },
  {
    id: 'angulos-paralelas',
    track: 'base',
    badge: '180° • OPV',
    title: 'Ângulos e retas paralelas',
    desc: 'Opostos pelo vértice, suplementares e cortes por transversal.',
    keywords: 'angulos paralelas transversal opostos pelo vertice suplementares alternos',
    summary5s: 'Ângulos <strong>OPV</strong> são iguais. Em retas paralelas cortadas por transversal, só existem <strong>dois valores</strong> (o agudo e o obtuso) que somam 180°.',
    formulaHtml: `Suplementares: α + β = <span class="text-emerald-600">180°</span> &nbsp;|&nbsp; OPV: iguais`,
    legend: 'Reto = 90° • Raso = 180° • Volta completa = 360°',
    diagramHtml: `
      <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
        <svg class="w-48 h-32 shrink-0" viewBox="0 0 220 130" fill="none" aria-label="Paralelas cortadas por transversal">
          <line x1="20" y1="38" x2="200" y2="38" stroke="#211D47" stroke-width="3"/>
          <line x1="20" y1="92" x2="200" y2="92" stroke="#211D47" stroke-width="3"/>
          <line x1="65" y1="12" x2="155" y2="118" stroke="#009E7A" stroke-width="3"/>
          <text x="108" y="32" fill="#FF6B6B" font-size="13" font-weight="bold">α</text>
          <text x="115" y="108" fill="#FF6B6B" font-size="13" font-weight="bold">α</text>
        </svg>
        <div class="text-sm text-slate-700 space-y-1 max-w-xs">
          <p><strong>Alternos internos</strong> são iguais (fazem o "Z").</p>
          <p><strong>Colaterais internos</strong> somam 180°.</p>
        </div>
      </div>`,
    examples: [
      { q: 'Complemento de 35°', steps: ['90° − 35°'], a: '55°' },
      { q: 'Suplemento de 120°', steps: ['180° − 120°'], a: '60°' },
      { q: 'Dois ângulos internos de um triângulo: 50° e 70°', steps: ['180° − (50° + 70°)'], a: '60°' }
    ],
    shortcuts: [
      'Complementar = 90°; Suplementar = 180°.',
      'Soma dos ângulos internos de qualquer triângulo = 180°.',
      'Na dúvida entre dois ângulos em paralelas: ou são iguais ou somam 180°.'
    ],
    quizzes: [
      { q: 'Suplemento de 100°?', a: '80°' },
      { q: 'Complemento de 60°?', a: '30°' },
      { q: '3º ângulo de triângulo com 40° e 90°?', a: '50°' }
    ],
    simType: 'none'
  },
  {
    id: 'pg',
    track: 'adv',
    badge: 'aₙ = a₁ · qⁿ⁻¹',
    title: 'Progressão geométrica (PG)',
    desc: 'Multiplica sempre pelo mesmo número (a razão q).',
    keywords: 'pg progressao geometrica razao termo geral sequencia exponencial',
    summary5s: 'Cada termo nasce multiplicando por <span class="text-blue-600 font-bold">q</span>. Para achar q, divida um termo pelo anterior.',
    formulaHtml: `aₙ = <span class="text-emerald-600">a₁</span> · <span class="text-blue-600">q</span><sup class="text-navy">n−1</sup>`,
    legend: 'q = a₂ / a₁ • q > 1 cresce • 0 < q < 1 diminui',
    examples: [
      { q: 'PG (2, 6, 18, ...): qual q?', steps: ['6 ÷ 2'], a: '3' },
      { q: '4º termo de (3, 6, 12, ...)', steps: ['3 · 2³ = 3 · 8'], a: '24' },
      { q: 'PG (100, 50, 25, ...): tipo?', steps: ['q = 0,5 (entre 0 e 1)'], a: 'Decrescente' }
    ],
    shortcuts: [
      'q negativo alterna os sinais (+, −, +, −).',
      'PG infinita com −1 < q < 1 tem soma finita: S = a₁ / (1 − q).',
      'Sempre confira o expoente: é n − 1, não n.'
    ],
    quizzes: [
      { q: 'Razão de (5, 15, 45, ...)?', a: '3' },
      { q: 'Próximo termo de (1, 4, 16, ...)?', a: '64' },
      { q: '3º termo com a₁ = 2 e q = 5?', a: '50' }
    ],
    simType: 'none'
  },
  {
    id: 'funcao-exponencial',
    track: 'adv',
    badge: 'f(x) = aˣ',
    title: 'Função exponencial',
    desc: 'O x vai para o expoente — crescimento explosivo ou decaimento.',
    keywords: 'funcao exponencial crescimento decaimento base equacao exponencial',
    summary5s: 'Quando a variável está no <strong>expoente</strong>, o resultado explode rápido. Se <span class="text-blue-600 font-bold">a &gt; 1</span> cresce; se <span class="text-coral font-bold">0 &lt; a &lt; 1</span> cai.',
    formulaHtml: `f(x) = <span class="text-blue-600">a</span><sup class="text-emerald-600">x</sup> &nbsp;|&nbsp; a<sup>u</sup> = a<sup>v</sup> → u = v`,
    legend: 'Igualou as bases? Corte-as e resolva os expoentes',
    examples: [
      { q: '2ˣ = 32', steps: ['32 = 2⁵ → x = 5'], a: 'x = 5' },
      { q: 'f(x) = 3ˣ → f(0)', steps: ['3⁰'], a: '1' },
      { q: 'f(x) = (0,5)ˣ cresce ou cai?', steps: ['0 < 0,5 < 1'], a: 'Decrescente' }
    ],
    shortcuts: [
      'Toda função exponencial passa por (0, 1).',
      'Imagem é sempre positiva (f(x) > 0).',
      'Fatore tudo na mesma base antes de igualar expoentes.'
    ],
    quizzes: [
      { q: 'Resolva: 5ˣ = 25', a: 'x = 2' },
      { q: 'Quanto é 4⁰?', a: '1' },
      { q: 'Em 2ˣ, dobrar x faz o quê? (ex.: 2² → 2³)', a: 'Multiplica por 2' }
    ],
    simType: 'none'
  },
  {
    id: 'combinatoria',
    track: 'adv',
    badge: 'PFC • n!',
    title: 'Análise combinatória (PFC e fatorial)',
    desc: 'Conte possibilidades multiplicando etapas antes de decorar fórmula.',
    keywords: 'combinatoria pfc principio multiplicativo fatorial permutacao arranjo combinacao',
    summary5s: '<strong>Etapas independentes?</strong> Multiplique as opções de cada etapa (<strong>PFC</strong>). Ordem importa? Pense em fila; ordem não importa? Divida repetições.',
    formulaHtml: `Total = <span class="text-blue-600">e₁</span> × <span class="text-emerald-600">e₂</span> × <span class="text-indigo-600">e₃</span> &nbsp;|&nbsp; 4! = 24`,
    legend: '0! = 1 (por definição)',
    examples: [
      { q: '3 camisetas e 4 calças → looks', steps: ['3 × 4'], a: '12' },
      { q: 'Quanto é 5!?', steps: ['5 × 4 × 3 × 2 × 1'], a: '120' },
      { q: 'Senha de 2 dígitos (0–9) repetindo', steps: ['10 × 10'], a: '100' }
    ],
    shortcuts: [
      'Desenhe "tracinhos" para cada vaga/etapa antes de multiplicar.',
      'Na prova, leia se pode repetir elementos.',
      '5! ÷ 3! = 5 × 4 = 20 (corte o que repete).'
    ],
    quizzes: [
      { q: 'Quanto é 3!?', a: '6' },
      { q: '2 caminhos de ida e 3 de volta?', a: '6' },
      { q: 'Quanto é 0!?', a: '1' }
    ],
    simType: 'none'
  },
  {
    id: 'probabilidade',
    track: 'adv',
    badge: 'P = fav / tot',
    title: 'Probabilidade básica',
    desc: 'O que você quer dividido por tudo que pode acontecer.',
    keywords: 'probabilidade evento espaco amostral chance porcentagem dado moeda',
    summary5s: 'Sempre fica entre <strong>0</strong> (impossível) e <strong>1</strong> (certo). Monte <span class="text-emerald-600 font-bold">o que serve</span> em cima e <span class="text-blue-600 font-bold">o total</span> embaixo.',
    formulaHtml: `P(A) = <span class="frac text-emerald-600"><span>casos favoráveis</span><span>casos possíveis</span></span>`,
    legend: 'Complementar: P(não A) = 1 − P(A)',
    examples: [
      { q: 'Tirar número par em um dado', steps: ['Pares: {2, 4, 6} = 3; Total = 6'], a: '<span class="frac"><span>1</span><span>2</span></span> (50%)' },
      { q: 'Cara em uma moeda', steps: ['1 / 2'], a: '0,5' },
      { q: 'Não tirar 6 em um dado', steps: ['1 − 1/6'], a: '<span class="frac"><span>5</span><span>6</span></span>' }
    ],
    shortcuts: [
      'Evento "ou" (disjuntos) → soma; eventos "e" (independentes) → multiplica.',
      'Se pedir "pelo menos um", calcule 1 − (nenhum).',
      'Converta para % multiplicando por 100.'
    ],
    quizzes: [
      { q: 'Probabilidade de tirar 7 em dado comum?', a: '0' },
      { q: 'Tirar 3 em dado de 6 lados?', a: '1/6' },
      { q: 'Se P(A) = 0,3, qual P(não A)?', a: '0,7' }
    ],
    simType: 'none'
  },
  {
    id: 'estatistica',
    track: 'adv',
    badge: 'Média • Moda • Mediana',
    title: 'Estatística: média, moda e mediana',
    desc: 'Três jeitos de resumir uma lista de números sem cair em pegadinha.',
    keywords: 'estatistica media aritmetica moda mediana rol',
    summary5s: '<strong>Média</strong> soma e divide. <strong>Moda</strong> é quem mais aparece. <strong>Mediana</strong> é o meio — mas <strong>ordene antes</strong>!',
    formulaHtml: `x̄ = <span class="frac text-blue-600"><span>soma</span><span>n</span></span> &nbsp;|&nbsp; Mo = mais frequente`,
    legend: 'Mediana com quantidade par = média dos dois do meio',
    examples: [
      { q: 'Notas 6, 8, 10 → média', steps: ['(6 + 8 + 10) / 3 = 24 / 3'], a: '8' },
      { q: 'Lista [7, 2, 5, 9, 5] → moda', steps: ['5 aparece duas vezes'], a: '5' },
      { q: 'Lista [9, 1, 5] → mediana', steps: ['Ordena: 1, 5, 9 → meio é 5'], a: '5' }
    ],
    shortcuts: [
      'Sem ordenar a lista, você quase sempre erra a mediana.',
      'Pode haver mais de uma moda (bimodal) ou nenhuma.',
      'Valor extremo puxa a média, mas mexe pouco na mediana.'
    ],
    quizzes: [
      { q: 'Média de 4 e 10?', a: '7' },
      { q: 'Moda de [2, 2, 3, 4, 4, 4]?', a: '4' },
      { q: 'Mediana de [10, 2, 6]?', a: '6' }
    ],
    simType: 'none'
  }
];
