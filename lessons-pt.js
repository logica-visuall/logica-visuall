const lessonsPt = [
  {
    id: 'potenciacao',
    track: 'base',
    level: 'fácil',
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
    level: 'fácil',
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
    level: 'médio',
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
    level: 'médio',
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
    level: 'fácil',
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
    level: 'fácil',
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
    level: 'médio',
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
    level: 'médio',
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
    level: 'médio',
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
    level: 'difícil',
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
    level: 'difícil',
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
    level: 'médio',
    badge: 'f(x) = ax + b',
    title: 'Função do 1º grau: reta, a e b',
    desc: 'Forma geral, inclinação (a), intercepto em y (b) e raiz da função.',
    keywords: 'funcao primeiro grau afim reta coeficiente angular linear grafico raiz',
    summary5s: 'É uma <strong>função polinomial do 1º grau</strong> cujo gráfico é sempre uma <strong>reta</strong>: <span class="text-blue-600 font-bold">a</span> inclina e <span class="text-emerald-600 font-bold">b</span> marca onde corta o eixo y.',
    formulaHtml: `f(x) = <span class="text-blue-600">a</span>x + <span class="text-emerald-600">b</span>`,
    legend: 'a > 0: cresce • a < 0: decresce • f(0) = b',
    diagramHtml: `
      <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
        <svg class="w-48 h-36 shrink-0" viewBox="0 0 220 150" fill="none" aria-label="Gráfico de função afim">
          <line x1="20" y1="125" x2="205" y2="125" stroke="#94a3b8" stroke-width="2"/>
          <line x1="45" y1="15" x2="45" y2="140" stroke="#94a3b8" stroke-width="2"/>
          <line x1="30" y1="120" x2="185" y2="25" stroke="#009E7A" stroke-width="3.5"/>
          <circle cx="45" cy="95" r="5" fill="#FF6B6B"/>
          <text x="56" y="99" fill="#FF6B6B" font-size="13" font-weight="bold">b = f(0)</text>
          <text x="132" y="24" fill="#211D47" font-size="13" font-weight="bold">a &gt; 0 (cresce)</text>
        </svg>
        <div class="text-sm text-slate-700 space-y-1 max-w-xs">
          <p><strong>Zero / raiz:</strong> resolva <code>ax + b = 0</code> → <code>x = −b/a</code>.</p>
          <p><strong>Coeficiente a:</strong> <code>Δy / Δx</code>.</p>
        </div>
      </div>`,
    examples: [
      { q: 'f(x) = 2x + 3 → f(4)', steps: ['2·4 + 3 = 8 + 3'], a: '11' },
      { q: 'Raiz de f(x) = 3x − 6', steps: ['3x − 6 = 0 → 3x = 6'], a: 'x = 2' },
      { q: 'f(x) = −x + 5', steps: ['a = −1 (< 0) e corta y em 5'], a: 'Decrescente; y = 5' }
    ],
    shortcuts: [
      'a > 0 sobe; a < 0 desce; a = 0 é constante.',
      'Para achar onde corta o eixo y, faça x = 0.',
      'Para achar onde corta o eixo x, faça f(x) = 0.'
    ],
    quizzes: [
      { q: 'Em f(x) = 5x − 2, onde corta o eixo y?', a: '−2 (f(0) = −2)' },
      { q: 'Em f(x) = −4x + 1, ela cresce ou decresce?', a: 'Decresce (a = −4)' },
      { q: 'Qual a raiz de f(x) = 2x − 10?', a: '5 (2x = 10)' }
    ],
    simType: 'none'
  },
  {
    id: 'funcao-quadratica',
    track: 'adv',
    level: 'difícil',
    badge: 'ax² + bx + c',
    title: 'Função quadrática e Bhaskara',
    desc: 'Coeficientes, parábola, delta, raiz dupla e soma e produto.',
    keywords: 'funcao segundo grau quadratica parabola bhaskara delta vertice raizes soma produto',
    summary5s: 'Forma geral <strong>f(x) = ax² + bx + c</strong> (a ≠ 0). O <span class="text-coral font-bold">Δ</span> indica quantas raízes reais existem; <span class="text-blue-600 font-bold">a</span> define a concavidade.',
    formulaHtml: `x = <span class="frac text-navy"><span>−b ± √Δ</span><span>2a</span></span> &nbsp;|&nbsp; <span class="text-coral">Δ = b² − 4ac</span>`,
    legend: 'Δ > 0: 2 raízes • Δ = 0: raiz dupla • Δ < 0: sem raiz real',
    diagramHtml: `
      <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
        <svg class="w-48 h-36 shrink-0" viewBox="0 0 220 150" fill="none" aria-label="Parábola com raízes e vértice">
          <line x1="15" y1="95" x2="205" y2="95" stroke="#94a3b8" stroke-width="2"/>
          <path d="M 35 20 Q 110 175 185 20" stroke="#211D47" stroke-width="3.5" fill="none"/>
          <circle cx="65" cy="95" r="4.5" fill="#009E7A"/>
          <circle cx="155" cy="95" r="4.5" fill="#009E7A"/>
          <circle cx="110" cy="128" r="4.5" fill="#FF6B6B"/>
          <text x="56" y="114" fill="#009E7A" font-size="11" font-weight="bold">x₁</text>
          <text x="148" y="114" fill="#009E7A" font-size="11" font-weight="bold">x₂</text>
          <text x="122" y="134" fill="#FF6B6B" font-size="11" font-weight="bold">Vértice</text>
        </svg>
        <div class="text-sm text-slate-700 space-y-1 max-w-xs">
          <p><strong>Coeficientes:</strong> a (x²), b (x), c (termo livre).</p>
          <p><strong>Soma e produto:</strong> S = −b/a • P = c/a.</p>
        </div>
      </div>`,
    examples: [
      { q: 'x² − 5x + 6 = 0 (a=1, b=−5, c=6)', steps: ['Δ = 25 − 24 = 1', 'x = (5 ± 1)/2'], a: 'x = 3 e x = 2' },
      { q: 'x² + 2x + 1 = 0 (raiz dupla)', steps: ['Δ = 2² − 4·1·1 = 0', 'x = (−2 ± 0)/2'], a: 'x = −1 (dupla)' },
      { q: 'Soma e produto de x² − 7x + 10 = 0', steps: ['S = −(−7)/1 = 7', 'P = 10/1 = 10'], a: 'Raízes 2 e 5' }
    ],
    shortcuts: [
      'Δ = 0 significa que a parábola encosta no eixo x em um ponto só.',
      'Use soma e produto para conferir raízes inteiras em segundos.',
      'xᵥ = −b / (2a) acha o eixo de simetria do vértice.'
    ],
    quizzes: [
      { q: 'Quando Δ = 0, o que acontece com as raízes?', a: 'Há uma raiz dupla (a parábola tangencia o eixo x)' },
      { q: 'Em 3x² − 2x + 5 = 0, quem é b?', a: '−2 (com o sinal)' },
      { q: 'Se a < 0, o vértice representa máximo ou mínimo?', a: 'Máximo (parábola voltada para baixo)' }
    ],
    simType: 'none'
  },
  {
    id: 'trigonometria',
    track: 'adv',
    level: 'difícil',
    badge: 'sen • cos • tg',
    title: 'Razões trigonométricas (triângulo retângulo)',
    desc: 'Seno, cosseno e tangente com macete claro para não trocar os catetos.',
    keywords: 'trigonometria seno cosseno tangente cateto oposto adjacente hipotenusa',
    summary5s: 'Em relação ao ângulo θ: <strong>sen</strong> = CO/HIP, <strong>cos</strong> = CA/HIP e <strong>tg</strong> = <span class="text-coral font-bold">CO/CA</span> (o quanto sobe por unidade que avança).',
    formulaHtml: `sen = <span class="frac text-emerald-600"><span>CO</span><span>HIP</span></span> &nbsp; cos = <span class="frac text-blue-600"><span>CA</span><span>HIP</span></span> &nbsp; tg = <span class="frac text-coral"><span>CO</span><span>CA</span></span>`,
    legend: 'CO = cateto oposto • CA = cateto adjacente • HIP = hipotenusa',
    diagramHtml: `
      <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
        <svg class="w-48 h-36 shrink-0" viewBox="0 0 220 155" fill="none" aria-label="Triângulo retângulo com ângulo theta">
          <polygon points="30,128 180,128 30,28" fill="#211D47" fill-opacity="0.06" stroke="#211D47" stroke-width="3"/>
          <rect x="30" y="112" width="16" height="16" stroke="#211D47" stroke-width="2" fill="none"/>
          <path d="M 152 128 A 28 28 0 0 0 144 106" stroke="#FF6B6B" stroke-width="2.5" fill="none"/>
          <text x="148" y="118" fill="#FF6B6B" font-size="13" font-weight="bold">θ</text>
          <text x="84" y="148" fill="#211D47" font-size="12" font-weight="bold">CA</text>
          <text x="10" y="82" fill="#009E7A" font-size="12" font-weight="bold">CO</text>
          <text x="122" y="68" fill="#211D47" font-size="12" font-weight="bold">HIP</text>
        </svg>
        <div class="text-sm text-slate-700 space-y-1 max-w-xs">
          <p><strong>CO = oposto</strong> ao ângulo; <strong>CA = encostado</strong> (sem ser hipotenusa).</p>
          <p><strong>tg θ = CO / CA</strong> (não depende da hipotenusa).</p>
        </div>
      </div>`,
    examples: [
      { q: 'CO = 3, HIP = 5 → sen θ', steps: ['3 / 5'], a: '<span class="frac"><span>3</span><span>5</span></span> (0,6)' },
      { q: 'CA = 4, HIP = 5 → cos θ', steps: ['4 / 5'], a: '<span class="frac"><span>4</span><span>5</span></span> (0,8)' },
      { q: 'CO = 6, CA = 8 → tg θ', steps: ['6 / 8 simplifica por 2'], a: '<span class="frac"><span>3</span><span>4</span></span>' }
    ],
    shortcuts: [
      'Macete da tangente: "Tangente é o Tombo" → CO sobre CA (sem hipotenusa).',
      'sen(30°) = cos(60°) = 1/2.',
      'tg(θ) = sen(θ) / cos(θ).'
    ],
    quizzes: [
      { q: 'Qual razão usa CO e CA?', a: 'Tangente (tg)' },
      { q: 'Qual o valor de sen(30°)?', a: '1/2 (0,5)' },
      { q: 'Quais razões têm a hipotenusa no denominador?', a: 'Seno e cosseno (CO/HIP e CA/HIP)' }
    ],
    simType: 'none'
  },
  {
    id: 'pa',
    track: 'adv',
    level: 'médio',
    badge: 'aₙ = a₁ + (n−1)r',
    title: 'Progressão aritmética (PA)',
    desc: 'Termo geral, razão e soma dos termos com passo a passo detalhado.',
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
      { q: 'PA (2, 5, 8, ...): 10º termo', steps: ['r = 3; a₁₀ = 2 + (10 − 1)·3 = 2 + 27'], a: '29' },
      { q: 'Razão de (20, 15, 10, ...)', steps: ['a₂ − a₁ = 15 − 20'], a: 'r = −5' },
      { q: 'Soma dos 5 primeiros de (1, 3, 5, 7, 9)', steps: ['a₁ = 1, a₅ = 9, n = 5', 'S₅ = (1 + 9) · 5 / 2 = 10 · 5 / 2 = 50 / 2'], a: '25' }
    ],
    shortcuts: [
      'Para achar r, sempre faça termo da frente menos o de trás.',
      'r > 0 = crescente; r < 0 = decrescente; r = 0 = constante.',
      'Na soma, pareie as pontas (1º com último).'
    ],
    quizzes: [
      { q: 'Em (4, 8, 12, ...), qual é a razão?', a: '4 (8 − 4 = 4)' },
      { q: 'Qual o 3º termo se a₁ = 10 e r = −2?', a: '6 (10, 8, 6)' },
      { q: 'Soma de (2, 4, 6)?', a: '12 ((2 + 6) · 3 / 2 = 24 / 2)' }
    ],
    simType: 'none'
  },
  {
    id: 'mmc-mdc',
    track: 'base',
    level: 'fácil',
    badge: 'MMC • MDC',
    title: 'MMC e MDC: o que significam e quando usar',
    desc: 'Mínimo Múltiplo Comum e Máximo Divisor Comum explicados sem decoreba.',
    keywords: 'mmc mdc minimo multiplo comum maximo divisor comum fatoracao primos',
    summary5s: '<strong>MMC</strong> = menor número que entra na tabuada de todos (para juntar/sincronizar). <strong>MDC</strong> = maior número que divide todos sem sobra (para repartir igual).',
    formulaHtml: `<span class="text-emerald-600">MMC</span> (múltiplo comum) &nbsp;|&nbsp; <span class="text-blue-600">MDC</span> (divisor comum)`,
    legend: 'Múltiplo = pra cima (tabuada) • Divisor = pra baixo (repartir)',
    diagramHtml: `
      <div class="max-w-lg mx-auto grid sm:grid-cols-2 gap-3 text-xs bg-white p-4 rounded-xl border border-slate-200">
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
          <div class="font-bold text-emeraldBrand text-sm mb-1">MMC — Mínimo Múltiplo Comum</div>
          <p class="text-slate-700 mb-1">Menor resultado da tabuada em comum.</p>
          <p class="font-mono text-navy">12: 12, 24, <strong>36</strong>…<br>18: 18, <strong>36</strong>…</p>
        </div>
        <div class="p-3 rounded-xl bg-blue-50 border border-blue-200">
          <div class="font-bold text-blue-600 text-sm mb-1">MDC — Máximo Divisor Comum</div>
          <p class="text-slate-700 mb-1">Maior número que divide todos sem resto.</p>
          <p class="font-mono text-navy">12: 1, 2, 3, 4, <strong>6</strong>, 12<br>18: 1, 2, 3, <strong>6</strong>, 9, 18</p>
        </div>
      </div>`,
    examples: [
      { q: 'MMC(6, 8)', steps: ['Múltiplos de 6: 6, 12, 18, 24...', 'Múltiplos de 8: 8, 16, 24...'], a: '24' },
      { q: 'MDC(12, 18)', steps: ['Divisores comuns: 1, 2, 3, 6 → maior é 6'], a: '6' },
      { q: 'Frações 1/6 + 1/4', steps: ['MMC(6, 4) = 12 para igualar denominadores'], a: '5/12' }
    ],
    shortcuts: [
      'Encontros, ciclos ou frações → MMC.',
      'Maior tamanho igual, sem sobras → MDC.',
      'Na fatoração simultânea: o MDC usa só os primos que dividem todos naquela linha.'
    ],
    quizzes: [
      { q: 'MMC de 4 e 6?', a: '12 (menor múltiplo comum)' },
      { q: 'MDC de 15 e 20?', a: '5 (maior divisor comum)' },
      { q: 'Qual usar para somar frações de bases diferentes?', a: 'MMC' }
    ],
    simType: 'none'
  },
  {
    id: 'decimais-dizimas',
    track: 'base',
    level: 'fácil',
    badge: '0,333... = ⅓',
    title: 'Números decimais e dízimas periódicas',
    desc: 'Vírgula alinhada, multiplicação por 10/100 e como voltar para fração.',
    keywords: 'decimal decimais virgula dizima periodica geratriz',
    summary5s: 'São números com vírgula que representam partes de 1. Na soma/subtração, <strong>alinhe a vírgula</strong>; nas dízimas, um bloco repete para sempre e vira fração.',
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
      { q: 'Fração geratriz de 0,555...', steps: ['Um algarismo repetindo → 5/9'], a: '5/9' }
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
    level: 'fácil',
    badge: 'a/b = c/d',
    title: 'Razão e proporção',
    desc: 'Diferença entre razão e proporção, meios e extremos e escalas.',
    keywords: 'razao proporcao escala densidade velocidade media meios extremos',
    summary5s: '<strong>Razão</strong> é uma divisão entre duas grandezas. <strong>Proporção</strong> é a igualdade entre duas razões (produto dos extremos = produto dos meios).',
    formulaHtml: `<span class="frac text-coral"><span>a</span><span>b</span></span> = <span class="frac text-blue-600"><span>c</span><span>d</span></span> → <span class="text-coral">a·d</span> = <span class="text-blue-600">b·c</span>`,
    legend: 'Extremos: a e d (pontas) • Meios: b e c (miolo)',
    diagramHtml: `
      <div class="max-w-lg mx-auto bg-white p-4 rounded-xl border border-slate-200 text-center space-y-2">
        <div class="font-mono text-base font-bold">
          <span class="text-coral">2</span> : <span class="text-blue-600">4</span> = <span class="text-blue-600">3</span> : <span class="text-coral">6</span>
        </div>
        <div class="flex justify-center gap-6 text-xs">
          <span class="px-2.5 py-1 rounded bg-red-50 text-coral font-bold">Extremos: 2 e 6 (2×6 = 12)</span>
          <span class="px-2.5 py-1 rounded bg-blue-50 text-blue-600 font-bold">Meios: 4 e 3 (4×3 = 12)</span>
        </div>
      </div>`,
    examples: [
      { q: '[RAZÃO] Velocidade de 180 km em 3 h', steps: ['Uma divisão só: 180 ÷ 3'], a: '60 km/h' },
      { q: '[PROPORÇÃO] Escala 1 : 1000 → 2 cm no mapa', steps: ['1/1000 = 2/x → 1·x = 1000·2'], a: '2000 cm (20 m)' },
      { q: '[PROPORÇÃO] x/6 = 2/3', steps: ['Extremos = meios: 3x = 12 → x = 4'], a: '4' }
    ],
    shortcuts: [
      'Uma conta comparando duas grandezas = razão. Duas razões iguais = proporção.',
      'Converta tudo para a mesma unidade antes de montar a razão.',
      'Em proporção, multiplique extremos e meios para achar o termo faltante.'
    ],
    quizzes: [
      { q: 'Razão de 12 para 4?', a: '3 (12 ÷ 4)' },
      { q: 'Se x/5 = 4/10, quanto vale x?', a: '2 (10x = 20)' },
      { q: 'Em 2/4 = 3/6, quais são os meios?', a: '4 e 3' }
    ],
    simType: 'none'
  },
  {
    id: 'areas-planas',
    track: 'base',
    level: 'fácil',
    badge: 'Layout Visual',
    title: 'Áreas de figuras planas',
    desc: 'Cada figura com seu próprio desenho e elementos identificados.',
    keywords: 'area areas geometria plana triangulo trapezio circulo pi raio retangulo',
    summary5s: 'Área mede o <strong>espaço por dentro</strong>. Cada figura tem sua fórmula ligada aos elementos do desenho (base, altura, raio).',
    formulaHtml: `A = <span class="text-navy">espaço interno</span>`,
    legend: 'Altura (h) sempre forma 90° com a base',
    diagramHtml: `
      <div class="grid sm:grid-cols-2 gap-4">
        <div class="p-4 rounded-2xl bg-white border border-slate-200">
          <div class="font-bold text-navy mb-2">Retângulo / Quadrado — A = b · h</div>
          <svg class="w-full h-28" viewBox="0 0 220 110" fill="none">
            <rect x="35" y="20" width="145" height="65" fill="#009E7A" fill-opacity="0.16" stroke="#211D47" stroke-width="2.5"/>
            <text x="102" y="102" fill="#211D47" font-size="13" font-weight="bold">base (b)</text>
            <text x="186" y="57" fill="#FF6B6B" font-size="13" font-weight="bold">h</text>
          </svg>
        </div>
        <div class="p-4 rounded-2xl bg-white border border-slate-200">
          <div class="font-bold text-navy mb-2">Triângulo — A = (b · h) / 2</div>
          <svg class="w-full h-28" viewBox="0 0 220 110" fill="none">
            <polygon points="30,88 185,88 95,18" fill="#3B82F6" fill-opacity="0.16" stroke="#211D47" stroke-width="2.5"/>
            <line x1="95" y1="18" x2="95" y2="88" stroke="#FF6B6B" stroke-width="2" stroke-dasharray="4 3"/>
            <text x="100" y="58" fill="#FF6B6B" font-size="13" font-weight="bold">h</text>
            <text x="100" y="104" fill="#211D47" font-size="13" font-weight="bold">base (b)</text>
          </svg>
        </div>
        <div class="p-4 rounded-2xl bg-white border border-slate-200">
          <div class="font-bold text-navy mb-2">Trapézio — A = ((B + b) · h) / 2</div>
          <svg class="w-full h-28" viewBox="0 0 220 110" fill="none">
            <polygon points="25,88 195,88 155,22 65,22" fill="#F59E0B" fill-opacity="0.18" stroke="#211D47" stroke-width="2.5"/>
            <line x1="110" y1="22" x2="110" y2="88" stroke="#FF6B6B" stroke-width="2" stroke-dasharray="4 3"/>
            <text x="98" y="16" fill="#211D47" font-size="12" font-weight="bold">b</text>
            <text x="105" y="104" fill="#211D47" font-size="12" font-weight="bold">B</text>
            <text x="116" y="58" fill="#FF6B6B" font-size="12" font-weight="bold">h</text>
          </svg>
        </div>
        <div class="p-4 rounded-2xl bg-white border border-slate-200">
          <div class="font-bold text-navy mb-2">Círculo — A = π · r²</div>
          <svg class="w-full h-28" viewBox="0 0 220 110" fill="none">
            <circle cx="110" cy="55" r="38" fill="#009E7A" fill-opacity="0.14" stroke="#211D47" stroke-width="2.5"/>
            <line x1="110" y1="55" x2="148" y2="55" stroke="#FF6B6B" stroke-width="2.5"/>
            <circle cx="110" cy="55" r="3" fill="#211D47"/>
            <text x="122" y="48" fill="#FF6B6B" font-size="13" font-weight="bold">r</text>
          </svg>
        </div>
      </div>`,
    examples: [
      { q: 'Triângulo: b = 10, h = 6', steps: ['(10 × 6) ÷ 2 = 30'], a: '30' },
      { q: 'Círculo: r = 3', steps: ['π × 3²'], a: '9π' },
      { q: 'Trapézio: B = 10, b = 6, h = 4', steps: ['(10 + 6) × 4 ÷ 2 = 16 × 2'], a: '32' }
    ],
    shortcuts: [
      'Lado inclinado nunca é altura.',
      'Diâmetro = 2 × raio.',
      'Área sempre leva unidade ao quadrado (cm², m²).'
    ],
    quizzes: [
      { q: 'Área de retângulo 8 × 5?', a: '40 (b · h)' },
      { q: 'Área de triângulo b = 6, h = 4?', a: '12 ((6·4)/2)' },
      { q: 'Se diâmetro = 10, qual o raio?', a: '5 (10 ÷ 2)' }
    ],
    simType: 'none'
  },
  {
    id: 'angulos-paralelas',
    track: 'base',
    level: 'fácil',
    badge: 'Mapa Visual',
    title: 'Ângulos e retas paralelas',
    desc: 'Layout visual para OPV, suplementares, correspondentes e alternos.',
    keywords: 'angulos paralelas transversal opostos pelo vertice suplementares alternos correspondentes',
    summary5s: 'Em duas paralelas cortadas por uma transversal, só existem <strong>dois valores</strong> de ângulo: os iguais entre si e os suplementares (somam 180°).',
    formulaHtml: `α + β = <span class="text-emerald-600">180°</span> &nbsp;|&nbsp; OPV = iguais`,
    legend: 'Vermelho: ângulos iguais • Azul: suplementares ao vermelho',
    diagramHtml: `
      <div class="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
        <svg class="w-full h-40" viewBox="0 0 360 150" fill="none" aria-label="Paralelas r e s cortadas por transversal t">
          <line x1="25" y1="42" x2="335" y2="42" stroke="#211D47" stroke-width="3"/>
          <line x1="25" y1="108" x2="335" y2="108" stroke="#211D47" stroke-width="3"/>
          <line x1="95" y1="12" x2="255" y2="138" stroke="#009E7A" stroke-width="3"/>
          <text x="155" y="34" fill="#FF6B6B" font-size="14" font-weight="bold">α</text>
          <text x="122" y="60" fill="#2563EB" font-size="14" font-weight="bold">β</text>
          <text x="208" y="100" fill="#FF6B6B" font-size="14" font-weight="bold">α (alterno)</text>
          <text x="175" y="128" fill="#2563EB" font-size="14" font-weight="bold">β</text>
        </svg>
        <div class="grid sm:grid-cols-3 gap-2 text-xs text-center">
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>OPV:</strong> cruzam no X e são iguais</div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>Alternos internos:</strong> fazem o "Z" (iguais)</div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200"><strong>Suplementares:</strong> α + β = 180°</div>
        </div>
      </div>`,
    examples: [
      { q: 'Complemento de 35°', steps: ['90° − 35°'], a: '55°' },
      { q: 'Suplemento de 120°', steps: ['180° − 120°'], a: '60°' },
      { q: 'Triângulo com 50° e 70°', steps: ['180° − (50° + 70°)'], a: '60°' }
    ],
    shortcuts: [
      'Complementar = 90°; Suplementar = 180°.',
      'Soma dos ângulos internos de um triângulo = 180°.',
      'Em paralelas + transversal, qualquer par ou é igual ou soma 180°.'
    ],
    quizzes: [
      { q: 'Suplemento de 100°?', a: '80° (180 − 100)' },
      { q: 'Complemento de 60°?', a: '30° (90 − 60)' },
      { q: '3º ângulo de triângulo (40° e 90°)?', a: '50° (180 − 130)' }
    ],
    simType: 'none'
  },
  {
    id: 'pg',
    track: 'adv',
    level: 'médio',
    badge: 'aₙ = a₁ · qⁿ⁻¹',
    title: 'Progressão geométrica (PG)',
    desc: 'Multiplicação sucessiva, razão negativa e soma finita.',
    keywords: 'pg progressao geometrica razao termo geral soma finita negativa',
    summary5s: 'Cada termo nasce <strong>multiplicando pelo anterior</strong> por q. Se <span class="text-coral font-bold">q &lt; 0</span>, os sinais alternam (+, −, +, −).',
    formulaHtml: `aₙ = <span class="text-emerald-600">a₁</span> · <span class="text-blue-600">q</span><sup class="text-navy">n−1</sup> &nbsp;|&nbsp; Sₙ = <span class="frac text-navy"><span>a₁(qⁿ − 1)</span><span>q − 1</span></span>`,
    legend: 'q = a₂ / a₁ • Soma finita vale para q ≠ 1',
    diagramHtml: `
      <div class="bg-white p-4 rounded-xl border border-slate-200 space-y-2 text-center">
        <div class="flex flex-wrap items-center justify-center gap-2 font-mono text-sm">
          <span class="px-3 py-1 rounded bg-blue-50 text-blue-700 font-bold">2</span>
          <span class="text-xs text-emeraldBrand font-bold">×(−2)→</span>
          <span class="px-3 py-1 rounded bg-red-50 text-coral font-bold">−4</span>
          <span class="text-xs text-emeraldBrand font-bold">×(−2)→</span>
          <span class="px-3 py-1 rounded bg-blue-50 text-blue-700 font-bold">8</span>
          <span class="text-xs text-emeraldBrand font-bold">×(−2)→</span>
          <span class="px-3 py-1 rounded bg-red-50 text-coral font-bold">−16</span>
        </div>
        <p class="text-xs text-slate-600">Razão negativa alterna o sinal a cada passo.</p>
      </div>`,
    examples: [
      { q: 'PG (2, 6, 18, ...): 4º termo', steps: ['q = 3; a₄ = 2 · 3³ = 2 · 27'], a: '54' },
      { q: 'PG com a₁ = 3 e q = −2 (3 primeiros)', steps: ['3, −6, 12 (alterna sinal)'], a: '3, −6, 12' },
      { q: 'Soma dos 4 primeiros de (2, 4, 8, 16)', steps: ['S₄ = 2·(2⁴ − 1) / (2 − 1) = 2·15 / 1'], a: '30' }
    ],
    shortcuts: [
      'q negativo alterna sinais; se |q| > 1, o módulo cresce.',
      'Na soma finita, confira se você usou n (quantidade de termos) no expoente.',
      'Para achar q, divida um termo pelo anterior.'
    ],
    quizzes: [
      { q: 'Razão de (5, 15, 45)?', a: '3 (15 ÷ 5)' },
      { q: 'Sinal do 2º termo se a₁ = 4 e q = −3?', a: 'Negativo (−12)' },
      { q: 'Soma de (1, 2, 4)?', a: '7 (1 + 2 + 4)' }
    ],
    simType: 'none'
  },
  {
    id: 'funcao-exponencial',
    track: 'adv',
    level: 'difícil',
    badge: 'f(x) = aˣ',
    title: 'Função exponencial',
    desc: 'Condições da base, gráficos crescente/decrescente e expoente zero.',
    keywords: 'funcao exponencial crescimento decaimento base equacao exponencial zero',
    summary5s: 'A variável está no <strong>expoente</strong>. Exige <span class="text-blue-600 font-bold">a &gt; 0</span> e <span class="text-coral font-bold">a ≠ 1</span>; toda curva passa por (0, 1).',
    formulaHtml: `f(x) = <span class="text-blue-600">a</span><sup class="text-emerald-600">x</sup> &nbsp;<span class="text-sm text-slate-500">(a &gt; 0 e a ≠ 1)</span>`,
    legend: 'a > 1: cresce • 0 < a < 1: decresce',
    diagramHtml: `
      <div class="grid sm:grid-cols-2 gap-4">
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="text-xs font-bold text-emeraldBrand mb-1">Crescente (a &gt; 1)</div>
          <svg class="w-full h-28" viewBox="0 0 200 110" fill="none">
            <line x1="15" y1="90" x2="185" y2="90" stroke="#94a3b8" stroke-width="1.5"/>
            <line x1="45" y1="12" x2="45" y2="100" stroke="#94a3b8" stroke-width="1.5"/>
            <path d="M 20 88 Q 100 84 175 18" stroke="#009E7A" stroke-width="3" fill="none"/>
            <circle cx="45" cy="70" r="4" fill="#FF6B6B"/>
            <text x="53" y="68" fill="#FF6B6B" font-size="11" font-weight="bold">(0,1)</text>
          </svg>
        </div>
        <div class="p-3 rounded-xl bg-white border border-slate-200">
          <div class="text-xs font-bold text-coral mb-1">Decrescente (0 &lt; a &lt; 1)</div>
          <svg class="w-full h-28" viewBox="0 0 200 110" fill="none">
            <line x1="15" y1="90" x2="185" y2="90" stroke="#94a3b8" stroke-width="1.5"/>
            <line x1="45" y1="12" x2="45" y2="100" stroke="#94a3b8" stroke-width="1.5"/>
            <path d="M 25 18 Q 95 82 180 88" stroke="#FF6B6B" stroke-width="3" fill="none"/>
            <circle cx="45" cy="70" r="4" fill="#211D47"/>
            <text x="53" y="68" fill="#211D47" font-size="11" font-weight="bold">(0,1)</text>
          </svg>
        </div>
      </div>`,
    examples: [
      { q: '2ˣ = 32', steps: ['32 = 2⁵ → x = 5'], a: 'x = 5' },
      { q: 'f(x) = 3ˣ → f(0)', steps: ['3⁰ = 1 porque 3¹ ÷ 3¹ = 3¹⁻¹ = 3⁰ = 1'], a: '1' },
      { q: 'f(x) = (1/2)ˣ', steps: ['0 < 1/2 < 1'], a: 'Decrescente' }
    ],
    shortcuts: [
      'Base não pode ser 1 (1ˣ é constante) nem negativa/zero para função real.',
      'Todo número ≠ 0 elevado a 0 dá 1.',
      'Igualou as bases? Corte-as e resolva os expoentes.'
    ],
    quizzes: [
      { q: 'Por que a ≠ 1?', a: 'Porque 1ˣ seria constante, não exponencial' },
      { q: 'Quanto é 3⁰?', a: '1' },
      { q: 'Em 5ˣ = 25, quanto vale x?', a: '2 (5² = 25)' }
    ],
    simType: 'none'
  },
  {
    id: 'combinatoria',
    track: 'adv',
    level: 'difícil',
    badge: 'PFC • P • C',
    title: 'Análise combinatória: PFC, permutação e combinação',
    desc: 'Quando a ordem importa, quando não importa e como tratar repetições.',
    keywords: 'combinatoria pfc principio multiplicativo permutacao arranjo combinacao repeticao',
    summary5s: '<strong>PFC</strong> multiplica etapas. <strong>Permutação</strong> troca todos de lugar (ordem importa). <strong>Combinação</strong> escolhe grupos (ordem não importa).',
    formulaHtml: `C<sub>n,k</sub> = <span class="frac text-navy"><span>n!</span><span>k!(n−k)!</span></span> &nbsp;|&nbsp; P<sub>n</sub> = n!`,
    legend: 'Ordem importa → Permutação/Arranjo • Ordem não importa → Combinação',
    diagramHtml: `
      <div class="grid sm:grid-cols-3 gap-2 text-xs bg-white p-4 rounded-xl border border-slate-200">
        <div class="p-3 rounded-lg bg-slate-50 border border-slate-200">
          <div class="font-bold text-navy mb-1">PFC</div>
          <p>3 camisas × 2 calças = <strong>6</strong> looks.</p>
        </div>
        <div class="p-3 rounded-lg bg-blue-50 border border-blue-200">
          <div class="font-bold text-blue-700 mb-1">Permutação (ordem importa)</div>
          <p>Senha 12 ≠ 21. P₃ = 3! = <strong>6</strong>.</p>
        </div>
        <div class="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
          <div class="font-bold text-emeraldBrand mb-1">Combinação (ordem não importa)</div>
          <p>Dupla {Ana, Bia} = {Bia, Ana}. C₃,₂ = <strong>3</strong>.</p>
        </div>
      </div>`,
    examples: [
      { q: '3 camisetas e 4 calças (PFC)', steps: ['3 × 4'], a: '12' },
      { q: 'Anagramas de "CASA" (repetição de A)', steps: ['4! ÷ 2! = 24 ÷ 2'], a: '12' },
      { q: 'Escolher 2 de 4 alunos (sem ordem)', steps: ['4! ÷ (2! · 2!) = 24 ÷ 4'], a: '6' }
    ],
    shortcuts: [
      'Divida por k! apenas quando há elementos repetidos ou grupos sem ordem (para não contar duplicado).',
      'Desenhe tracinhos para cada vaga no PFC.',
      '0! = 1.'
    ],
    quizzes: [
      { q: 'Fila de 3 pessoas (ordem importa)?', a: '6 (3!)' },
      { q: 'Dupla de 3 pessoas (ordem não importa)?', a: '3 (C₃,₂)' },
      { q: 'Quanto é 0!?', a: '1' }
    ],
    simType: 'none'
  },
  {
    id: 'probabilidade',
    track: 'adv',
    level: 'médio',
    badge: 'P = fav / tot',
    title: 'Probabilidade básica',
    desc: 'Espaço amostral, eventos disjuntos (soma) e independentes (multiplicação).',
    keywords: 'probabilidade evento espaco amostral disjuntos independentes dado moeda',
    summary5s: 'P(A) = <strong>favoráveis / possíveis</strong>. Eventos <strong>disjuntos</strong> (não ocorrem juntos) somam; eventos <strong>independentes</strong> multiplicam.',
    formulaHtml: `P(A) = <span class="frac text-emerald-600"><span>favoráveis</span><span>possíveis</span></span>`,
    legend: 'Disjuntos → soma • Independentes → multiplica',
    diagramHtml: `
      <div class="bg-white p-4 rounded-xl border border-slate-200 space-y-2 text-center">
        <div class="text-xs font-bold text-navy">Espaço amostral do dado: {1, 2, 3, 4, 5, 6}</div>
        <div class="flex flex-wrap justify-center gap-2 font-mono text-sm">
          <span class="px-3 py-1 rounded bg-emerald-100 text-emeraldBrand font-bold">2</span>
          <span class="px-3 py-1 rounded bg-emerald-100 text-emeraldBrand font-bold">4</span>
          <span class="px-3 py-1 rounded bg-emerald-100 text-emeraldBrand font-bold">6</span>
          <span class="px-3 py-1 rounded bg-slate-100 text-slate-500">1</span>
          <span class="px-3 py-1 rounded bg-slate-100 text-slate-500">3</span>
          <span class="px-3 py-1 rounded bg-slate-100 text-slate-500">5</span>
        </div>
        <p class="text-xs text-slate-600">Verde = favoráveis (pares: 3) • Total = 6 → P = 3/6 = 1/2.</p>
      </div>`,
    examples: [
      { q: '[DISJUNTOS] Tirar 2 ou 5 em 1 dado', steps: ['1/6 + 1/6'], a: '2/6 = 1/3' },
      { q: '[INDEPENDENTES] Cara na moeda e 6 no dado', steps: ['1/2 × 1/6'], a: '1/12' },
      { q: 'Não tirar 6 em um dado', steps: ['1 − 1/6'], a: '5/6' }
    ],
    shortcuts: [
      'Não podem acontecer juntos → some as probabilidades.',
      'Um não interfere no outro → multiplique.',
      'Complementar: 1 − P(A).'
    ],
    quizzes: [
      { q: 'Probabilidade de tirar 7 em dado comum?', a: '0 (impossível)' },
      { q: 'Tirar 3 em dado de 6 lados?', a: '1/6' },
      { q: 'Cara e cara em 2 moedas?', a: '1/4 (1/2 × 1/2)' }
    ],
    simType: 'none'
  },
  {
    id: 'estatistica',
    track: 'adv',
    level: 'fácil',
    badge: 'Média • Moda • Mediana',
    title: 'Estatística: média, moda e mediana',
    desc: 'Resumo de dados e cálculo da mediana com quantidade par.',
    keywords: 'estatistica media aritmetica moda mediana rol par',
    summary5s: '<strong>Média</strong> soma e divide. <strong>Moda</strong> mais frequente. <strong>Mediana</strong> é o centro após ordenar (com quantidade par, faz a média dos dois do meio).',
    formulaHtml: `x̄ = <span class="frac text-blue-600"><span>soma</span><span>n</span></span> &nbsp;|&nbsp; Mo = mais frequente`,
    legend: 'Ordene sempre antes de achar a mediana',
    diagramHtml: `
      <div class="bg-white p-4 rounded-xl border border-slate-200 text-center space-y-2">
        <div class="text-xs font-bold text-navy">Mediana com quantidade PAR: [4, 10, 2, 8] → ordena: [2, 4, 8, 10]</div>
        <div class="flex justify-center gap-2 font-mono text-sm">
          <span class="px-3 py-1 rounded bg-slate-100 text-slate-500">2</span>
          <span class="px-3 py-1 rounded bg-emerald-100 text-emeraldBrand font-bold">4</span>
          <span class="px-3 py-1 rounded bg-emerald-100 text-emeraldBrand font-bold">8</span>
          <span class="px-3 py-1 rounded bg-slate-100 text-slate-500">10</span>
        </div>
        <p class="text-xs text-slate-700 font-mono">Mediana = (4 + 8) ÷ 2 = <strong>6</strong></p>
      </div>`,
    examples: [
      { q: 'Notas 6, 8, 10 → média', steps: ['(6 + 8 + 10) ÷ 3 = 24 ÷ 3'], a: '8' },
      { q: 'Lista [7, 2, 5, 9, 5] → moda', steps: ['5 aparece duas vezes'], a: '5' },
      { q: 'Lista [9, 1, 5, 3] → mediana', steps: ['Ordena: [1, 3, 5, 9] → (3 + 5) ÷ 2'], a: '4' }
    ],
    shortcuts: [
      'Sem ordenar a lista, você quase sempre erra a mediana.',
      'Pode haver mais de uma moda ou nenhuma.',
      'Valor extremo puxa a média para perto dele.'
    ],
    quizzes: [
      { q: 'Média de 4 e 10?', a: '7 ((4+10)/2)' },
      { q: 'Moda de [2, 2, 3, 4, 4, 4]?', a: '4' },
      { q: 'Mediana de [10, 2, 6, 8]?', a: '7 (ordenado: 2,6,8,10 → (6+8)/2)' }
    ],
    simType: 'none'
  }
];
