import { Course } from '../../types/curriculum';

export const programacioCourse: Course = {
  id: 'programacio-integrativa',
  code: 'ENG-310',
  title: 'Programació Integrativa: TypeScript, HTML i CSS',
  subtitle: 'Arquitectura web completa: semàntica, layout modern, tipatge estricte i rendiment',
  department: 'Escola d’Enginyeria Informàtica',
  area: 'Ciència i Tècnica',
  ects: 9,
  level: 'Universitari · Enginyeria Web',
  accentColor: '#0F766E',
  description:
    'Assignatura d’enginyeria front-end integral per dominar la tríada del navegador a nivell professional. Inclou semàntica HTML5 i accessibilitat WCAG, motors de renderització, arquitectura CSS (@layer, Flexbox, Grid, Container Queries), tipatge avançat en TypeScript (genèrics, utility types, narrowing), gestió d’estat, seguretat web (XSS/CSP) i Core Web Vitals.',
  learningOutcomes: [
    'Construir documents HTML5 accessibles conformes a WCAG AA amb formularis validats i estructures semàntiques netes.',
    'Dissenyar sistemes de maquetació robustos amb Box Model, @layer, Flexbox, CSS Grid, variables i Container Queries.',
    'Aplicar TypeScript estricte (unions discriminades, genèrics, utility types i manipulació segura del DOM/asincronia).',
    'Optimitzar el rendiment (Core Web Vitals: LCP, INP, CLS), la seguretat front-end (XSS/CSP) i la persistència immutable.'
  ],
  bibliography: [
    'MDN Web Docs (2025). HTML, CSS, and TypeScript Architecture Guides. Mozilla Foundation.',
    'Vanderkam, D. (2024). Effective TypeScript: 83 Specific Ways to Improve Your TypeScript. O’Reilly.',
    'Andrew, R. (2021). The New CSS Layout. A Book Apart.',
    'W3C WAI (2024). Web Content Accessibility Guidelines (WCAG) 2.2.'
  ],
  glossary: [
    {
      term: 'Especificitat i @layer',
      unitNumber: 2,
      definition: 'Les capes de cascada (@layer) tenen prioritat per ordre de declaració abans de calcular l’especificitat individual (IDs, classes, elements).',
      referenceFormula: '@layer reset, base, components, utilities;'
    },
    {
      term: 'box-sizing: border-box',
      unitNumber: 2,
      definition: 'Inclou padding i border dins l’amplada/alçada declarada, eliminant desbordaments inesperats.',
      referenceFormula: 'width total = width (contingut + padding + border)'
    },
    {
      term: 'Container Queries (@container)',
      unitNumber: 2,
      definition: 'Permet que un component s’adapti a l’amplada del seu contenidor pare directe i no només a la del viewport global.',
      referenceFormula: 'container-type: inline-size; → @container (min-width: 420px) { ... }'
    },
    {
      term: 'Unió discriminada i Utility Types',
      unitNumber: 3,
      definition: 'Combinació d’un camp literal discriminant amb operadors de tipus com Pick<T, K>, Omit<T, K> o Record<K, V> per modelar estats sense redundància.',
      referenceFormula: 'type ResumCurs = Pick<Curs, "id" | "title" | "ects">'
    },
    {
      term: 'Core Web Vitals (LCP, INP, CLS)',
      unitNumber: 4,
      definition: 'Mètriques essencials d’experiència real: Largest Contentful Paint (<2,5 s), Interaction to Next Paint (<200 ms) i Cumulative Layout Shift (<0,1).',
      referenceFormula: 'LCP ≤ 2,5 s · INP ≤ 200 ms · CLS ≤ 0,1'
    }
  ],
  units: [
    {
      id: 'prog-u1',
      number: 1,
      title: 'Semàntica HTML5, accessibilitat i renderització',
      objective: 'Dissenyar marcatge significatiu, formularis robustos, dades tabulars i optimitzar el Critical Rendering Path.',
      lessons: [
        {
          id: 'prog-u1-l1',
          number: '1.1',
          title: 'Elements semàntics i accessibilitat (WCAG / ARIA)',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'HTML defineix l’arbre d’accessibilitat del navegador. Substituir <div> genèrics per etiquetes semàntiques (<header>, <main>, <nav>, <article>, <button>) atorga navegació per teclat, rol implícit i compatibilitat amb lectors de pantalla sense codi JavaScript extra.',
            keyConcepts: [
              {
                term: 'Primera regla d’ARIA',
                definition: 'No facis servir ARIA si existeix un element HTML natiu equivalent (<button> sempre guanya a <div role="button">).'
              },
              {
                term: 'Un sol <main> visible',
                definition: 'Delimita el contingut central únic de la vista per permetre salts directes d’accessibilitat.'
              }
            ],
            formulaOrExample: {
              label: 'Estructura semàntica base',
              content: '<header><nav>...</nav></header><main><article>...</article></main><footer>...</footer>',
              isCode: true
            },
            commonPitfall: 'Utilitzar <a href="#"> sense destí real per a accions (en lloc de <button>) o posar icones interactives sense aria-label.'
          },
          exercises: [
            {
              id: 'prog-u1-l1-e1',
              type: 'multiple-choice',
              prompt: 'Per què és una mala pràctica utilitzar un <div onClick={...}> en lloc d’un <button> per a una acció interactiva?',
              options: [
                'Perquè un <div> no és enfocable per teclat per defecte, no respon a Enter/Espai i no s’anuncia com a botó als lectors de pantalla.',
                'Perquè els navegadors prohibeixen onClick dins d’un <div>.',
                'Perquè el <div> no admet propietats CSS.',
                'Perquè TypeScript no permet funcions en un div.'
              ],
              correctIndex: 0,
              explanation:
                'Els controls nadius aporten interacció per teclat, focus i semàntica d’accessibilitat de sèrie.'
            },
            {
              id: 'prog-u1-l1-e2',
              type: 'fill-blank',
              prompt: 'Completa l’atribut d’accessibilitat obligatori en una imatge informativa o gràfic.',
              before: '<img src="/grafic.jpg" ',
              after: '="Evolució de les temperatures entre 1950 i 2025" />',
              choices: ['alt', 'title', 'name', 'aria-hidden'],
              correctChoice: 'alt',
              isCode: true,
              explanation:
                'L’atribut alt proporciona el text alternatiu essencial per a tecnologies assistives.'
            },
            {
              id: 'prog-u1-l1-e3',
              type: 'matching',
              prompt: 'Associa cada etiqueta HTML5 amb el seu rol estructural.',
              pairs: [
                { id: 'h1', left: '<nav>', right: 'Bloc principal d’enllaços de navegació' },
                { id: 'h2', left: '<main>', right: 'Contingut central únic de la pàgina' },
                { id: 'h3', left: '<article>', right: 'Peça independent i redistribuïble' },
                { id: 'h4', left: '<aside>', right: 'Contingut complementari o barra lateral' }
              ],
              explanation:
                'L’arbre semàntic estructura la pàgina més enllà de l’aparença visual.'
            },
            {
              id: 'prog-u1-l1-e4',
              type: 'multiple-choice',
              prompt: 'Com s’ha de fer servir la jerarquia de títols (<h1> fins a <h6>)?',
              options: [
                'Respectant l’ordre lògic d’anidament sense saltar nivells només per la mida visual.',
                'Triant el número segons la mida en píxels que quedi més bonica.',
                'Posant tots els subtítols dins d’<h1>.',
                'Utilitzant <b> amb lletra gran en comptes d’etiquetes de capçalera.'
              ],
              correctIndex: 0,
              explanation:
                'La mida tipogràfica es defineix amb CSS; els nivells h1–h6 representen l’esquema documental.'
            }
          ]
        },
        {
          id: 'prog-u1-l2',
          number: '1.2',
          title: 'Formularis, etiquetatge i validació nativa',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'Un formulari robust vincula cada <label> amb el seu <input> mitjançant for/id. Els tipus natius (email, number, date) i atributs com required, min, max o pattern validen l’entrada abans d’executar JavaScript i obren el teclat adequat en dispositius mòbils.',
            keyConcepts: [
              {
                term: 'Vinculació for / id',
                definition: 'Clicar el <label> enfoca l’input associat i n’anuncia el propòsit als lectors de pantalla.'
              },
              {
                term: 'Atribut autocomplete',
                definition: 'Indicar valors com autocomplete="email" o "current-password" millora usabilitat i seguretat.'
              }
            ],
            formulaOrExample: {
              label: 'Camp accessible',
              content: '<label for="correu">Correu electrònic</label>\n<input id="correu" type="email" required />',
              isCode: true
            },
            commonPitfall: 'Oblidar type="button" en botons secundaris dins d’un <form>, fent que enviïn el formulari accidentalment.'
          },
          exercises: [
            {
              id: 'prog-u1-l2-e1',
              type: 'fill-blank',
              prompt: 'Completa la vinculació correcta entre l’etiqueta i el camp de text en HTML.',
              before: '<label ',
              after: '="usuari">Nom d’usuari</label>\n<input id="usuari" type="text" />',
              choices: ['for', 'name', 'target', 'bind'],
              correctChoice: 'for',
              isCode: true,
              explanation:
                'L’atribut "for" ha de coincidir amb l’"id" de l’input (en React JSX s’escriu htmlFor).'
            },
            {
              id: 'prog-u1-l2-e2',
              type: 'multiple-choice',
              prompt: 'Quin comportament té un <button> sense atribut type dins d’un <form>?',
              options: [
                'Actua per defecte com a type="submit" i envia el formulari.',
                'Actua com a type="button" i no fa res.',
                'Esborra tots els camps (reset).',
                'Llança un error de sintaxi.'
              ],
              correctIndex: 0,
              explanation:
                'Especifica sempre type="button" quan un botó dins d’un formulari no l’ha d’enviar.'
            },
            {
              id: 'prog-u1-l2-e3',
              type: 'token-builder',
              prompt: 'Construeix un camp numèric HTML vàlid per a una nota entre 0 i 10.',
              instruction: 'Ordena els fragments.',
              tokens: ['<input', 'type="number"', 'min="0"', 'max="10"', 'step="0.5"', 'required', '/>'],
              correctSequence: ['<input', 'type="number"', 'min="0"', 'max="10"', 'step="0.5"', 'required', '/>'],
              separator: ' ',
              explanation:
                'Activa la Constraint Validation API del navegador.'
            },
            {
              id: 'prog-u1-l2-e4',
              type: 'multiple-choice',
              prompt: 'Per què no s’ha d’usar el placeholder com a substitut únic del <label>?',
              options: [
                'Perquè desapareix en escriure, sovint té poc contrast i els lectors de pantalla no el tracten com a etiqueta permanent.',
                'Perquè impedeix que TypeScript llegeixi .value.',
                'Perquè només funciona en formularis GET.',
                'Perquè envia el text del placeholder com a dada real.'
              ],
              correctIndex: 0,
              explanation:
                'Els labels permanents milloren la memòria de treball de l’usuari i compleixen WCAG.'
            }
          ]
        },
        {
          id: 'prog-u1-l3',
          number: '1.3',
          title: 'Taules semàntiques, llistes de definició i metadades',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'Per mostrar dades tabulars reals (horaris, qualificacions, comparatives), HTML ofereix <table> amb <caption>, <thead>, <tbody> i <th scope="col|row">. Per a parelles terme-definició (glossaris, fitxes tècniques), la llista de definició <dl>/<dt>/<dd> aporta la semàntica exacta.',
            keyConcepts: [
              {
                term: 'Atribut scope a <th>',
                definition: 'scope="col" o scope="row" permet al lector de pantalla associar cada cel·la de dades amb la seva capçalera corresponent.'
              },
              {
                term: 'No usar <table> per maquetar',
                definition: 'Les taules són exclusivament per a dades bidimensionals; la disposició visual es resol amb CSS Grid/Flexbox.'
              }
            ],
            formulaOrExample: {
              label: 'Taula accessible',
              content: '<table><caption>Notes</caption><thead><tr><th scope="col">Curs</th><th scope="col">ECTS</th></tr></thead><tbody>...</tbody></table>',
              isCode: true
            },
            commonPitfall: 'Posar capçaleres de taula amb <td> en negreta en comptes de <th scope="col">.'
          },
          exercises: [
            {
              id: 'prog-u1-l3-e1',
              type: 'multiple-choice',
              prompt: 'Quin element HTML és el més adequat per representar un glossari de termes acadèmics i les seves definicions?',
              options: [
                '<dl> amb parelles de <dt> (terme) i <dd> (descripció)',
                '<ul> amb múltiples <br> dins de cada <li>',
                '<div> imbricats amb <span> en negreta',
                '<pre> formatat amb espais manuals'
              ],
              correctIndex: 0,
              explanation:
                'La Description List (<dl>) vincula semànticament termes (<dt>) amb definicions (<dd>).'
            },
            {
              id: 'prog-u1-l3-e2',
              type: 'fill-blank',
              prompt: 'Completa l’atribut que vincula una capçalera de columna amb les cel·les inferiors.',
              before: '<thead><tr><th ',
              after: '="col">Assignatura</th></tr></thead>',
              choices: ['scope', 'axis', 'headers', 'rel'],
              correctChoice: 'scope',
              isCode: true,
              explanation:
                'scope="col" indica que aquella cel·la encapçala tota la columna.'
            },
            {
              id: 'prog-u1-l3-e3',
              type: 'matching',
              prompt: 'Relaciona cada etiqueta de taula amb la seva funció.',
              pairs: [
                { id: 'tb1', left: '<caption>', right: 'Títol descriptiu oficial de la taula' },
                { id: 'tb2', left: '<thead>', right: 'Bloc d’encapçalaments de columnes' },
                { id: 'tb3', left: '<th scope="row">', right: 'Capçalera d’una fila concreta' },
                { id: 'tb4', left: '<tfoot>', right: 'Fila de totals o resum final' }
              ],
              explanation:
                'Separar thead, tbody i tfoot també facilita l’estilització i impressió de taules llargues.'
            },
            {
              id: 'prog-u1-l3-e4',
              type: 'multiple-choice',
              prompt: 'Per a què serveix l’etiqueta <meta name="viewport" content="width=device-width, initial-scale=1.0" />?',
              options: [
                'Indica al navegador mòbil que ajusti l’amplada lògica del CSS a l’amplada real de la pantalla en comptes d’escalar una vista d’escriptori a 980px.',
                'Bloqueja el zoom de l’usuari per accessibilitat.',
                'Activa el mode fosc automàticament.',
                'Accelera la càrrega de TypeScript.'
              ],
              correctIndex: 0,
              explanation:
                'Sense aquesta etiqueta, les media queries mòbils no s’apliquen correctament perquè el navegador simula una pantalla ampla.'
            }
          ]
        },
        {
          id: 'prog-u1-l4',
          number: '1.4',
          title: 'Cicle de renderització: DOM, CSSOM i Reflow',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'El navegador analitza l’HTML (DOM) i el CSS (CSSOM), els combina al Render Tree, calcula mides i posicions (Layout/Reflow), pinta píxels (Paint) i ajunta capes a la GPU (Composite). Animar propietats geomètriques dispara Reflow en cada frame, mentre transform i opacity s’executen directament a Composite.',
            keyConcepts: [
              {
                term: 'Layout (Reflow)',
                definition: 'Recàlcul geomètric costós disparat per canvis en width, height, top, margin o lectures síncrones d’offsetWidth.'
              },
              {
                term: 'Composite-only',
                definition: 'Animar transform i opacity manté 60–120 fps sense recalcular la geometria de la pàgina.'
              }
            ],
            formulaOrExample: {
              label: 'Critical Rendering Path',
              content: 'HTML → DOM  +  CSS → CSSOM  ⇒  Render Tree → Layout → Paint → Composite',
              isCode: true
            },
            commonPitfall: 'Intercalar lectures (element.offsetHeight) i escriptures d’estil dins d’un bucle genera Layout Thrashing.'
          },
          exercises: [
            {
              id: 'prog-u1-l4-e1',
              type: 'multiple-choice',
              prompt: 'Quines dues propietats CSS són ideals per a animacions fluides perquè s’executen exclusivament a la fase de Composite?',
              options: [
                'transform i opacity',
                'width i height',
                'margin-top i padding-left',
                'top i font-size'
              ],
              correctIndex: 0,
              explanation:
                'No afecten el flux geomètric dels elements veïns i es deleguen a la GPU.'
            },
            {
              id: 'prog-u1-l4-e2',
              type: 'token-builder',
              prompt: 'Ordena les fases del Critical Rendering Path del navegador.',
              instruction: 'Col·loca les etapes en ordre.',
              tokens: ['DOM + CSSOM', 'Render Tree', 'Layout (geometria)', 'Paint (píxels)', 'Composite (capes)'],
              correctSequence: ['DOM + CSSOM', 'Render Tree', 'Layout (geometria)', 'Paint (píxels)', 'Composite (capes)'],
              separator: ' → ',
              explanation:
                'Del codi font als píxels finals a pantalla.'
            },
            {
              id: 'prog-u1-l4-e3',
              type: 'fill-blank',
              prompt: 'Identifica què s’exclou completament de l’arbre de renderització.',
              before: 'Un element amb ',
              after: ' no forma part del Render Tree (a diferència de visibility: hidden, que sí que ocupa espai).',
              choices: ['display: none', 'opacity: 0', 'z-index: -1', 'overflow: hidden'],
              correctChoice: 'display: none',
              isCode: true,
              explanation:
                'display: none elimina la caixa del Render Tree i del càlcul de Layout.'
            },
            {
              id: 'prog-u1-l4-e4',
              type: 'multiple-choice',
              prompt: 'Què provoca el fenomen anomenat "Layout Thrashing"?',
              options: [
                'Alternar lectures geomètriques del DOM (getBoundingClientRect, offsetTop) i escriptures d’estil repetidament dins d’un bucle.',
                'Utilitzar massa variables CSS.',
                'Importar tipografies de Google Fonts.',
                'Tenir més d’un arxiu CSS.'
              ],
              correctIndex: 0,
              explanation:
                'Obliga el navegador a fer càlculs de Layout forçats i síncrons a cada iteració.'
            }
          ]
        }
      ]
    },
    {
      id: 'prog-u2',
      number: 2,
      title: 'Arquitectura CSS moderna i sistemes visuals',
      objective: 'Dominar l’especificitat, @layer, Flexbox, CSS Grid, variables i Container Queries.',
      lessons: [
        {
          id: 'prog-u2-l1',
          number: '2.1',
          title: 'Model de caixa, especificitat i Cascade Layers (@layer)',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'Amb box-sizing: border-box, el padding i la vora queden continguts dins l’amplada declarada. En la cascada moderna, abans de comparar l’especificitat dels selectors (ID, Classe, Element), el navegador avalua l’ordre de les capes @layer: les capes declarades més tard tenen prioritat sobre les anteriors.',
            keyConcepts: [
              {
                term: 'Càlcul (ID, Classe, Element)',
                definition: 'Un selector #nav .item (1,1,0) guanya sempre a ul li a span (0,0,4).'
              },
              {
                term: '@layer per a arquitectura neta',
                definition: 'Permet organitzar reset, tokens i utilitats sense guerres d’especificitat ni !important.'
              }
            ],
            formulaOrExample: {
              label: 'Reset i capes recomanades',
              content: '@layer reset, base, utilities;\n*, *::before, *::after { box-sizing: border-box; }',
              isCode: true
            },
            commonPitfall: 'Abusar d’!important per resoldre conflictes en lloc d’ajustar l’ordre de capes o reduir especificitat amb :where().'
          },
          exercises: [
            {
              id: 'prog-u2-l1-e1',
              type: 'multiple-choice',
              prompt: 'Tens una caixa amb width: 300px, padding: 20px, border: 2px solid i box-sizing: border-box. Quina amplada total ocupa?',
              options: ['300px exactes', '344px', '340px', '256px'],
              correctIndex: 0,
              explanation:
                'border-box absorbeix padding i border dins dels 300px.'
            },
            {
              id: 'prog-u2-l1-e2',
              type: 'multiple-choice',
              prompt: 'Quin d’aquests selectors té l’especificitat més alta?',
              options: [
                '#sidebar .card a (1, 1, 1)',
                '.sidebar .menu .item .link (0, 4, 0)',
                'main section article div p a (0, 0, 6)',
                'a:hover (0, 1, 1)'
              ],
              correctIndex: 0,
              explanation:
                '1 ID supera qualsevol quantitat de classes o elements.'
            },
            {
              id: 'prog-u2-l1-e3',
              type: 'fill-blank',
              prompt: 'Completa la pseudoclasse moderna que aporta especificitat zero (0,0,0).',
              before: 'A diferència de :is(), la pseudoclasse ',
              after: '(.btn, .link) manté especificitat nul·la i facilita la personalització.',
              choices: [':where', ':not', ':has', ':root'],
              correctChoice: ':where',
              isCode: true,
              explanation:
                ':where() s’usa massivament en sistemes de disseny i resets moderns.'
            },
            {
              id: 'prog-u2-l1-e4',
              type: 'matching',
              prompt: 'Relaciona cada capa del Box Model amb la seva funció.',
              pairs: [
                { id: 'bm1', left: 'padding', right: 'Espai intern entre contingut i vora' },
                { id: 'bm2', left: 'margin', right: 'Espai extern entre caixes adjacents' },
                { id: 'bm3', left: 'border', right: 'Contorn visible que envolta el padding' },
                { id: 'bm4', left: 'outline', right: 'Anell d’enfocament que no altera el Layout' }
              ],
              explanation:
                'L’outline és perfecte per a :focus-visible perquè no provoca salt de disseny.'
            }
          ]
        },
        {
          id: 'prog-u2-l2',
          number: '2.2',
          title: 'Flexbox unidimensional i eixos de distribució',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'Flexbox distribueix elements en un eix principal (definit per flex-direction: row o column) i els alinea en l’eix perpendicular (creuat). Les propietats flex-grow, flex-shrink i flex-basis controlen com creix o s’encongeix cada fill dins l’espai sobrant.',
            keyConcepts: [
              {
                term: 'justify-content vs. align-items',
                definition: 'justify-content sempre actua sobre l’eix principal; align-items sobre l’eix creuat.'
              },
              {
                term: 'min-width: 0 en fills flex',
                definition: 'Evita que textos llargs o blocs de codi desbordin una columna flex en impedir que s’encongeixi per sota del contingut mínim.'
              }
            ],
            formulaOrExample: {
              label: 'Abreviatura recomanada',
              content: 'flex: 1 1 0%;  /* grow: 1, shrink: 1, basis: 0% → columnes d’igual mida */',
              isCode: true
            },
            commonPitfall: 'Pensar que justify-content sempre és horitzontal: quan flex-direction és column, justify-content passa a ser vertical!'
          },
          exercises: [
            {
              id: 'prog-u2-l2-e1',
              type: 'interactive-lab',
              labType: 'css-flexbox',
              prompt: 'Laboratori CSS Flexbox: configura el contenidor pare perquè els tres mòduls s’alineïn en fila horitzontal, repartits als extrems i centrats verticalment.',
              instruction: 'Selecciona els valors de flex-direction, justify-content i align-items.',
              targetDescription: 'Objectiu: flex-direction: row | justify-content: space-between | align-items: center.',
              explanation:
                'row situa l’eix principal en horitzontal i space-between envia el primer i últim element als extrems.'
            },
            {
              id: 'prog-u2-l2-e2',
              type: 'multiple-choice',
              prompt: 'Si canvies flex-direction a column, quin eix passa a controlar justify-content?',
              options: [
                'L’eix vertical (de dalt a baix).',
                'Continua controlant sempre l’eix horitzontal.',
                'Controla només la profunditat z-index.',
                'Deixa d’aplicar-se.'
              ],
              correctIndex: 0,
              explanation:
                'justify-content sempre segueix la direcció de l’eix principal.'
            },
            {
              id: 'prog-u2-l2-e3',
              type: 'fill-blank',
              prompt: 'Completa la propietat que permet que els elements flex saltin a la línia següent si no hi caben.',
              before: 'display: flex;\nflex-wrap: ',
              after: ';',
              choices: ['wrap', 'break', 'flow', 'multi'],
              correctChoice: 'wrap',
              isCode: true,
              explanation:
                'Per defecte flex-wrap és nowrap; posar wrap permet crear files responsives.'
            },
            {
              id: 'prog-u2-l2-e4',
              type: 'multiple-choice',
              prompt: 'Per què un text amb truncate (overflow: hidden; text-overflow: ellipsis) dins d’un fill flex sovint trenca el contenidor fins que hi afegim min-width: 0?',
              options: [
                'Perquè el valor per defecte min-width: auto en fills flex impedeix que la caixa es redueixi per sota de la mida intrínseca del text.',
                'Perquè Flexbox no suporta text-overflow.',
                'Perquè cal posar position: absolute a tots els textos.',
                'Per un bug de TypeScript.'
              ],
              correctIndex: 0,
              explanation:
                'Afegir min-width: 0 (classe min-w-0 en Tailwind) habilita el truncat net.'
            }
          ]
        },
        {
          id: 'prog-u2-l3',
          number: '2.3',
          title: 'CSS Grid bidimensional i pistes auto-adaptatives',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'CSS Grid gestiona files i columnes simultàniament des del contenidor pare. Amb la unitat fr, minmax() i repeat(auto-fit, ...), podem construir graelles que s’adapten a qualsevol pantalla sense escriure desenes de breakpoints.',
            keyConcepts: [
              {
                term: 'auto-fit vs. auto-fill',
                definition: 'auto-fit col·lapsa les pistes buides a 0 perquè els elements visibles s’eixamplin; auto-fill conserva l’espai de les columnes buides.'
              },
              {
                term: 'Subgrid',
                definition: 'grid-template-rows: subgrid permet que els elements fills d’una targeta s’alineïn amb les files d’altres targetes veïnes.'
              }
            ],
            formulaOrExample: {
              label: 'Graella responsiva canònica',
              content: 'display: grid;\ngrid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\ngap: 1.5rem;',
              isCode: true
            },
            commonPitfall: 'Utilitzar minmax(320px, 1fr) sense min(): en pantalles mòbils de 320px amb padding lateral, 320px desborda! Solució: minmax(min(100%, 300px), 1fr).'
          },
          exercises: [
            {
              id: 'prog-u2-l3-e1',
              type: 'multiple-choice',
              prompt: 'Quina diferència hi ha entre auto-fill i auto-fit dins de repeat() en CSS Grid?',
              options: [
                'auto-fit col·lapsa les pistes buides a 0 perquè les targetes existents s’estirin a ocupar tota l’amplada.',
                'auto-fill només funciona amb alçades fixes.',
                'auto-fit limita el màxim a dues files.',
                'Són sinònims exactes.'
              ],
              correctIndex: 0,
              explanation:
                'És clau quan tens menys ítems que columnes disponibles a pantalla ampla.'
            },
            {
              id: 'prog-u2-l3-e2',
              type: 'fill-blank',
              prompt: 'Completa la unitat flexible que reparteix l’espai lliure en CSS Grid.',
              before: 'grid-template-columns: 280px 1',
              after: ';',
              choices: ['fr', 'em', 'vw', 'pt'],
              correctChoice: 'fr',
              isCode: true,
              explanation:
                '1fr assigna tota la fracció d’espai restant després dels 280px.'
            },
            {
              id: 'prog-u2-l3-e3',
              type: 'multiple-choice',
              prompt: 'Què resol la propietat grid-template-rows: subgrid en una graella de targetes amb títols d’una o dues línies?',
              options: [
                'Permet que les capçaleres i peus de totes les targetes d’una fila comparteixin les mateixes pistes d’alineació horitzontal.',
                'Converteix el Grid en una taula HTML.',
                'Oculta les files sobrants.',
                'Centra el text automàticament.'
              ],
              correctIndex: 0,
              explanation:
                'Subgrid hereta les pistes del contenidor pare per alinear contingut intern entre targetes germanes.'
            },
            {
              id: 'prog-u2-l3-e4',
              type: 'token-builder',
              prompt: 'Construeix una definició de dues columnes on la segona ocupa el doble d’espai lliure que la primera.',
              instruction: 'Ordena el codi CSS.',
              tokens: ['display:', 'grid;', 'grid-template-columns:', '1fr', '2fr;', 'gap:', '1rem;'],
              correctSequence: ['display:', 'grid;', 'grid-template-columns:', '1fr', '2fr;', 'gap:', '1rem;'],
              separator: ' ',
              explanation:
                '1fr i 2fr divideixen l’espai disponible en proporció 1/3 i 2/3.'
            }
          ]
        },
        {
          id: 'prog-u2-l4',
          number: '2.4',
          title: 'Variables CSS, clamp() i Container Queries',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'Les propietats personalitzades (--color-accent) viuen al DOM i permeten tematització dinàmica. Amb clamp(min, ideal, max) creem tipografia fluida. Finalment, les Container Queries (@container) desacoblen els components del viewport global perquè s’adaptin a l’espai real del seu contenidor pare.',
            keyConcepts: [
              {
                term: '@container (Container Queries)',
                definition: 'Una mateixa targeta de curs pot veure’s compacta dins una barra lateral i horitzontal dins una àrea principal automàticament.'
              },
              {
                term: 'clamp(min, val, max)',
                definition: 'Manté un valor fluid dins d’un rang segur, evitant textos minúsculs en mòbil o gegants en monitors 4K.'
              }
            ],
            formulaOrExample: {
              label: 'Container Query modular',
              content: '.wrapper { container-type: inline-size; }\n@container (min-width: 500px) { .card { flex-direction: row; } }',
              isCode: true
            },
            commonPitfall: 'Oblidar declarar container-type: inline-size al contenidor pare: sense això, @container no troba cap referència per avaluar.'
          },
          exercises: [
            {
              id: 'prog-u2-l4-e1',
              type: 'multiple-choice',
              prompt: 'Quin problema resolen les Container Queries (@container) que les Media Queries (@media) tradicionals no podien resoldre fàcilment?',
              options: [
                'Permeten que un component s’adapti a l’amplada del seu propi contenidor (ex. sidebar vs. main) en lloc de dependre només de l’amplada total de la finestra.',
                'Substitueixen JavaScript per connectar-se a bases de dades.',
                'Redueixen la mida de les tipografies a la meitat.',
                'Només funcionen per canviar el color de fons del body.'
              ],
              correctIndex: 0,
              explanation:
                'Aporten veritable modularitat als sistemes de disseny basats en components.'
            },
            {
              id: 'prog-u2-l4-e2',
              type: 'fill-blank',
              prompt: 'Completa la funció CSS per limitar una mida tipogràfica entre un mínim i un màxim.',
              before: 'font-size: ',
              after: '(1.5rem, 3vw, 2.75rem);',
              choices: ['clamp', 'minmax', 'calc', 'fit'],
              correctChoice: 'clamp',
              isCode: true,
              explanation:
                'clamp() combina mínim, valor preferit i màxim en una sola expressió.'
            },
            {
              id: 'prog-u2-l4-e3',
              type: 'multiple-choice',
              prompt: 'Quin valor prendrà color: var(--brand, #1d4ed8) si --brand no s’ha definit enlloc?',
              options: ['#1d4ed8 (el valor de reserva)', 'transparent', 'Error de compilació', 'inherit sempre'],
              correctIndex: 0,
              explanation:
                'El segon paràmetre de var() actua com a fallback segur.'
            },
            {
              id: 'prog-u2-l4-e4',
              type: 'token-builder',
              prompt: 'Construeix una regla CSS declarant una variable a :root.',
              instruction: 'Ordena els fragments.',
              tokens: [':root', '{', '--radius-card:', '12px;', '}', '.card', '{', 'border-radius:', 'var(--radius-card);', '}'],
              correctSequence: [':root', '{', '--radius-card:', '12px;', '}', '.card', '{', 'border-radius:', 'var(--radius-card);', '}'],
              separator: ' ',
              explanation:
                ':root equival a <html> amb especificitat de pseudoclasse.'
            }
          ]
        }
      ]
    },
    {
      id: 'prog-u3',
      number: 3,
      title: 'TypeScript estricte, genèrics, DOM i asincronia',
      objective: 'Modelar dades complexes amb seguretat de tipus, dominar genèrics i tractar DOM i fetch sense any.',
      lessons: [
        {
          id: 'prog-u3-l1',
          number: '3.1',
          title: 'Interfícies, unions discriminades i narrowing',
          durationMinutes: 7,
          xpReward: 30,
          brief: {
            summary:
              'TypeScript valida la coherència dels tipus en temps de compilació. Les unions discriminades combinen una propietat literal comuna (ex. status: "ok" | "error") amb el narrowing per garantir que mai no accedim a camps inexistents.',
            keyConcepts: [
              {
                term: 'unknown vs. any',
                definition: 'any desactiva tota comprovació; unknown obliga a verificar el tipus en temps d’execució abans d’operar-hi.'
              },
              {
                term: 'Exhaustivitat amb never',
                definition: 'Assignar el cas default d’un switch a never fa que el compilador avisi si s’afegeix una variant nova no tractada.'
              }
            ],
            formulaOrExample: {
              label: 'Exemple de narrowing segur',
              content: 'function format(v: string | number) {\n  return typeof v === "number" ? v.toFixed(2) : v.trim();\n}',
              isCode: true
            },
            commonPitfall: 'Utilitzar assercions "as Tipus" per silenciar errors reals en lloc de validar amb type guards.'
          },
          exercises: [
            {
              id: 'prog-u3-l1-e1',
              type: 'multiple-choice',
              prompt: 'Quina diferència fonamental hi ha entre any i unknown en TypeScript?',
              options: [
                'unknown no permet cridar mètodes ni llegir propietats fins que no es comprova el tipus amb typeof, instanceof o un type guard.',
                'any només serveix per a números.',
                'unknown redueix la mida del bundle final.',
                'No hi ha diferència pràctica.'
              ],
              correctIndex: 0,
              explanation:
                'unknown manté la seguretat de tipus sense perdre flexibilitat en rebre dades externes.'
            },
            {
              id: 'prog-u3-l1-e2',
              type: 'fill-blank',
              prompt: 'Completa la signatura genèrica per a una resposta d’API reutilitzable.',
              before: 'interface ApiResult<T> { ok: boolean; data: ',
              after: '; }',
              choices: ['T', 'void', 'never', 'symbol'],
              correctChoice: 'T',
              isCode: true,
              explanation:
                '<T> parametritza el tipus intern de data per a cada crida.'
            },
            {
              id: 'prog-u3-l1-e3',
              type: 'multiple-choice',
              prompt: 'Com garanteixes que un switch sobre una unió discriminada cobreix totes les variants possibles?',
              options: [
                'Assignant la variable dins la branca default a un tipus never.',
                'Posant console.log al default.',
                'Convertint la variable a any.',
                'Fent tots els camps opcionals.'
              ],
              correctIndex: 0,
              explanation:
                'Si queda alguna variant sense tractar, TypeScript refusarà assignar-la a never.'
            },
            {
              id: 'prog-u3-l1-e4',
              type: 'token-builder',
              prompt: 'Declara un tipus d’unió de literals per a tres rols.',
              instruction: 'Construeix el tipus TypeScript.',
              tokens: ['type', 'Rol', '=', "'estudiant'", '|', "'docent'", '|', "'coordinador';"],
              correctSequence: ['type', 'Rol', '=', "'estudiant'", '|', "'docent'", '|', "'coordinador';"],
              separator: ' ',
              explanation:
                'Restringeix els valors vàlids en temps de compilació.'
            }
          ]
        },
        {
          id: 'prog-u3-l2',
          number: '3.2',
          title: 'Genèrics restringits i Utility Types (Pick, Omit, Record)',
          durationMinutes: 7,
          xpReward: 35,
          brief: {
            summary:
              'Els Utility Types integrats permeten derivar tipus nous a partir de models existents sense duplicar definicions (Principi DRY aplicat a tipus). Amb extends en genèrics (<T extends { id: string }>) restringim quins tipus admet una funció mantenint l’autocompletat complet.',
            keyConcepts: [
              {
                term: 'Pick<T, K> i Omit<T, K>',
                definition: 'Pick selecciona un subconjunt de propietats; Omit exclou propietats (p. ex. Omit<Usuari, "id"> per crear un registre nou).'
              },
              {
                term: 'Record<K, V> i Partial<T>',
                definition: 'Record crea diccionaris estrictament tipats; Partial torna opcionals totes les propietats (útil per a patch/updates).'
              }
            ],
            formulaOrExample: {
              label: 'Derivació neta de tipus',
              content: 'type CreateUserDto = Omit<User, "id" | "createdAt">;\ntype UpdateUserDto = Partial<CreateUserDto>;',
              isCode: true
            },
            commonPitfall: 'Copiar i enganxar interfícies gairebé idèntiques: quan canvia un camp, les còpies queden dessincronitzades.'
          },
          exercises: [
            {
              id: 'prog-u3-l2-e1',
              type: 'multiple-choice',
              prompt: 'Tens interface Curs { id: string; titol: string; ects: number }. Quin tipus genera Omit<Curs, "id">?',
              options: [
                '{ titol: string; ects: number }',
                '{ id: string }',
                '{ id?: string; titol?: string; ects?: number }',
                'string'
              ],
              correctIndex: 0,
              explanation:
                'Omit elimina les claus indicades, ideal per a formularis de creació abans que existeixi un id.'
            },
            {
              id: 'prog-u3-l2-e2',
              type: 'fill-blank',
              prompt: 'Completa el Utility Type per a un diccionari que mapeja identificadors de curs (string) amb els seus apunts (string).',
              before: 'const apunts: ',
              after: '<string, string> = {};',
              choices: ['Record', 'Pick', 'Partial', 'Readonly'],
              correctChoice: 'Record',
              isCode: true,
              explanation:
                'Record<K, V> defineix un objecte amb claus de tipus K i valors de tipus V.'
            },
            {
              id: 'prog-u3-l2-e3',
              type: 'matching',
              prompt: 'Associa cada Utility Type de TypeScript amb la seva transformació.',
              pairs: [
                { id: 'ut1', left: 'Partial<T>', right: 'Fa opcionals totes les propietats de T' },
                { id: 'ut2', left: 'Required<T>', right: 'Fa obligatòries totes les propietats de T' },
                { id: 'ut3', left: 'Readonly<T>', right: 'Impedeix reasignar propietats de T' },
                { id: 'ut4', left: 'Pick<T, "a" | "b">', right: 'Conserva únicament les propietats "a" i "b"' }
              ],
              explanation:
                'Aquests operadors es resolen íntegrament en compilació sense cost en execució.'
            },
            {
              id: 'prog-u3-l2-e4',
              type: 'multiple-choice',
              prompt: 'Què indica la restricció function getById<T extends { id: string }>(items: T[], id: string): T | undefined?',
              options: [
                'Accepta qualsevol array d’objectes que tinguin com a mínim id: string i retorna l’objecte conservant totes les seves propietats originals.',
                'Només accepta objectes que tinguin únicament la propietat id.',
                'Converteix tots els ítems en cadenes.',
                'Obliga que T hereti d’una classe JS.'
              ],
              correctIndex: 0,
              explanation:
                'extends actua com a límit mínim estructural mentre preserva el tipus concret de T al valor de retorn.'
            }
          ]
        },
        {
          id: 'prog-u3-l3',
          number: '3.3',
          title: 'Manipulació tipada del DOM i esdeveniments',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'document.querySelector() retorna Element | null perquè l’element pot no ser al DOM. Mitjançant genèrics (querySelector<HTMLInputElement>) i narrowing amb if/instanceof, accedim amb seguretat a .value o .disabled. En gestors d’esdeveniments, e.currentTarget té el tipus exacte de l’element que escolta l’acció.',
            keyConcepts: [
              {
                term: 'Genèric de querySelector',
                definition: 'document.querySelector<HTMLButtonElement>("#enviar") retorna HTMLButtonElement | null.'
              },
              {
                term: 'e.currentTarget vs. e.target',
                definition: 'e.currentTarget és l’element on s’ha registrat el listener; e.target és l’element fill concret clicat.'
              }
            ],
            formulaOrExample: {
              label: 'Consulta segura del DOM',
              content: 'const btn = document.querySelector<HTMLButtonElement>("#desa");\nif (btn) btn.disabled = true;',
              isCode: true
            },
            commonPitfall: 'Utilitzar l’operador no-nul (!) indiscriminadament (querySelector("#x")!) pot provocar crashes en temps d’execució.'
          },
          exercises: [
            {
              id: 'prog-u3-l3-e1',
              type: 'multiple-choice',
              prompt: 'Per què TypeScript marca error en document.querySelector("input").value sense comprovació?',
              options: [
                'Perquè querySelector pot retornar null si el selector no troba cap element.',
                'Perquè input no té propietat value.',
                'Perquè querySelector només accepta IDs.',
                'Perquè el DOM és asíncron.'
              ],
              correctIndex: 0,
              explanation:
                'Cal fer narrowing amb if (el) o encadenament opcional (el?.value).'
            },
            {
              id: 'prog-u3-l3-e2',
              type: 'fill-blank',
              prompt: 'Completa el tipus d’esdeveniment React per a un canvi en un <input>.',
              before: 'const handleChange = (e: React.ChangeEvent<',
              after: '>) => setText(e.target.value);',
              choices: ['HTMLInputElement', 'HTMLDivElement', 'MouseEvent', 'KeyboardEvent'],
              correctChoice: 'HTMLInputElement',
              isCode: true,
              explanation:
                'HTMLInputElement exposa la propietat tipada value: string.'
            },
            {
              id: 'prog-u3-l3-e3',
              type: 'multiple-choice',
              prompt: 'Quina diferència hi ha entre e.target i e.currentTarget en un clic dins d’un botó que conté una icona <span>?',
              options: [
                'e.currentTarget és el <button>; e.target pot ser el <span> intern si l’usuari ha clicat sobre la icona.',
                'e.target sempre és window.',
                'Són sempre idèntics.',
                'e.currentTarget només existeix al servidor.'
              ],
              correctIndex: 0,
              explanation:
                'Per llegir atributs com data-* del botó, usa sempre e.currentTarget.'
            },
            {
              id: 'prog-u3-l3-e4',
              type: 'matching',
              prompt: 'Relaciona cada etiqueta HTML amb la seva interfície DOM en TypeScript.',
              pairs: [
                { id: 'dom1', left: '<input>', right: 'HTMLInputElement' },
                { id: 'dom2', left: '<form>', right: 'HTMLFormElement' },
                { id: 'dom3', left: '<button>', right: 'HTMLButtonElement' },
                { id: 'dom4', left: '<canvas>', right: 'HTMLCanvasElement' }
              ],
              explanation:
                'Totes hereten d’HTMLElement.'
            }
          ]
        },
        {
          id: 'prog-u3-l4',
          number: '3.4',
          title: 'Asincronia, async/await i cancel·lació amb AbortController',
          durationMinutes: 7,
          xpReward: 30,
          brief: {
            summary:
              'Les funcions async retornen sempre Promise<T>. Amb fetch(), una resposta HTTP 404 o 500 NO rebutja la promesa automàticament: cal comprovar if (!res.ok). A més, en interfícies interactives, passar un AbortSignal a fetch permet cancel·lar peticions obsoletes quan l’usuari canvia de pestanya o escriu ràpid en un cercador.',
            keyConcepts: [
              {
                term: 'Comprovació res.ok',
                definition: 'fetch només llança excepció per errors de xarxa; codis 4xx/5xx arriben com a resposta resolta amb res.ok === false.'
              },
              {
                term: 'AbortController',
                definition: 'Evita condicions de cursa (race conditions) cancel·lant peticions anteriors dins el cleanup d’un useEffect.'
              }
            ],
            formulaOrExample: {
              label: 'Fetch cancel·lable i tipat',
              content: 'const ctrl = new AbortController();\nconst res = await fetch(url, { signal: ctrl.signal });\nif (!res.ok) throw new Error(`HTTP ${res.status}`);',
              isCode: true
            },
            commonPitfall: 'Fer servir await seqüencialment en dues crides independents en lloc d’executar-les en paral·lel amb Promise.all().'
          },
          exercises: [
            {
              id: 'prog-u3-l4-e1',
              type: 'multiple-choice',
              prompt: 'Si el servidor respon 404 Not Found a await fetch("/api/dades"), què fa JavaScript per defecte?',
              options: [
                'Resol la promesa normalment amb res.ok === false; cal comprovar-ho i llançar un Error manualment si es vol capturar al catch.',
                'Salta directament al catch(err).',
                'Reintenta la petició tres vegades.',
                'Recarrega la pàgina.'
              ],
              correctIndex: 0,
              explanation:
                'És un dels comportaments més importants de l’API fetch.'
            },
            {
              id: 'prog-u3-l4-e2',
              type: 'fill-blank',
              prompt: 'Completa el tipus de retorn d’una funció async.',
              before: 'async function getAlumnes(): ',
              after: ' { ... }',
              choices: ['Promise<Alumne[]>', 'Alumne[]', 'Async<Alumne>', 'Observable<Alumne>'],
              correctChoice: 'Promise<Alumne[]>',
              isCode: true,
              explanation:
                'Tota funció async retorna una Promise del tipus intern.'
            },
            {
              id: 'prog-u3-l4-e3',
              type: 'token-builder',
              prompt: 'Construeix una càrrega paral·lela de dues peticions independents.',
              instruction: 'Ordena el codi.',
              tokens: ['const', '[cursos,', 'usuari]', '=', 'await', 'Promise.all([getCursos(),', 'getUsuari()]);'],
              correctSequence: ['const', '[cursos,', 'usuari]', '=', 'await', 'Promise.all([getCursos(),', 'getUsuari()]);'],
              separator: ' ',
              explanation:
                'Redueix el temps total al de la petició més lenta.'
            },
            {
              id: 'prog-u3-l4-e4',
              type: 'multiple-choice',
              prompt: 'Per a què serveix passar signal: controller.signal a fetch dins d’un cercador en temps real?',
              options: [
                'Per cancel·lar peticions anteriors que encara no han arribat i evitar que una resposta antiga sobreescrigui una cerca més recent (race condition).',
                'Per encriptar la petició sense HTTPS.',
                'Per desar la resposta a localStorage automàticament.',
                'Per convertir JSON en XML.'
              ],
              correctIndex: 0,
              explanation:
                'Quan s’executa controller.abort(), la petició pendent es cancel·la netament.'
            }
          ]
        }
      ]
    },
    {
      id: 'prog-u4',
      number: 4,
      title: 'Arquitectura d’estat, seguretat web i rendiment',
      objective: 'Dissenyar estat immutable, protegir aplicacions contra XSS i optimitzar Core Web Vitals.',
      lessons: [
        {
          id: 'prog-u4-l1',
          number: '4.1',
          title: 'Estat immutable, dades derivades i màquines d’estat',
          durationMinutes: 6,
          xpReward: 35,
          brief: {
            summary:
              'Mutar arrays o objectes directament (arr.push()) trenca la detecció de canvis per referència en React i genera errors subtils. A més, evitar guardar "estat redundant" (per exemple, guardar alhora items[] i totalCount) fent servir dades derivades elimina estats impossibles.',
            keyConcepts: [
              {
                term: 'Estat derivat (Derived State)',
                definition: 'Calcula total = items.length o percentatge durant el render en lloc de duplicar-ho amb un segon useState.'
              },
              {
                term: 'Màquines d’estats finits',
                definition: 'En comptes de 3 booleans (isLoading, isError, isSuccess) que poden entrar en conflicte, usa una unió discriminada: status: "idle" | "loading" | "error" | "ready".'
              }
            ],
            formulaOrExample: {
              label: 'Actualització immutable',
              content: 'setItems(prev => [...prev, nouItem]); // mai prev.push(nouItem)',
              isCode: true
            },
            commonPitfall: 'Sincronitzar dos estats dependents amb un useEffect en lloc de calcular el segon valor directament durant el render.'
          },
          exercises: [
            {
              id: 'prog-u4-l1-e1',
              type: 'multiple-choice',
              prompt: 'Per què és millor modelar una càrrega de dades amb type Status = { state: "loading" } | { state: "error"; msg: string } | { state: "ready"; data: Curs[] } que amb tres booleans separats?',
              options: [
                'Impedeix estats contradictoris imposibles (com isLoading: true i isError: true alhora) i permet narrowing exacte en TypeScript.',
                'Perquè TypeScript no admet variables booleanes.',
                'Perquè ocupa menys bytes en JSON.',
                'Per evitar utilitzar async/await.'
              ],
              correctIndex: 0,
              explanation:
                'Fer els estats impossibles irrepresentables és una de les regles d’or de l’arquitectura front-end.'
            },
            {
              id: 'prog-u4-l1-e2',
              type: 'fill-blank',
              prompt: 'Completa l’actualització immutable per eliminar un element d’un array d’estat.',
              before: 'setNotes(prev => prev.',
              after: '(n => n.id !== idAEliminar));',
              choices: ['filter', 'splice', 'pop', 'shift'],
              correctChoice: 'filter',
              isCode: true,
              explanation:
                'Array.prototype.filter retorna una nova referència sense mutar l’array original (mentre que splice muta in-place).'
            },
            {
              id: 'prog-u4-l1-e3',
              type: 'multiple-choice',
              prompt: 'Tens un array de lliçons completades dins l’estat. Quin enfocament és més net per mostrar el percentatge de progrés?',
              options: [
                'Calcular el percentatge directament durant el render a partir de l’array existent (estat derivat).',
                'Crear un segon useState per al percentatge i actualitzar-lo dins d’un useEffect.',
                'Desar el percentatge en una variable global window.',
                'Recarregar la pàgina després de cada lliçó.'
              ],
              correctIndex: 0,
              explanation:
                'Menys estat sincronitzat significa zero dessincronitzacions i un sol render net.'
            },
            {
              id: 'prog-u4-l1-e4',
              type: 'multiple-choice',
              prompt: 'Què retorna Array.prototype.toSorted() respecte al clàssic .sort()?',
              options: [
                'Retorna un nou array ordenat sense mutar l’array original.',
                'Ordena sempre en ordre invers.',
                'Només ordena números parells.',
                'Converteix l’array en un Set.'
              ],
              correctIndex: 0,
              explanation:
                'toSorted(), toReversed() i with() són mètodes moderns immutables d’ECMAScript.'
            }
          ]
        },
        {
          id: 'prog-u4-l2',
          number: '4.2',
          title: 'Persistència al client: localStorage, JSON i validació',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'localStorage guarda parelles clau-valor com a cadenes de text síncrones per origen (protocol + domini + port) fins a ~5 MB. Com que les dades desades poden corrompre’s o quedar obsoletes entre versions de l’aplicació, cal embolcallar JSON.parse en try/catch i validar l’esquema abans de fer-lo servir.',
            keyConcepts: [
              {
                term: 'Versionat d’esquema',
                definition: 'Incloure una versió a la clau (ex. ateneu_progress_v1) o un camp version evita trencaments quan evoluciona el model de dades.'
              },
              {
                term: 'Mai secrets a localStorage',
                definition: 'Qualsevol script executat a la pàgina pot llegir localStorage; no s’hi han de guardar claus privades ni tokens sensibles exposables a XSS.'
              }
            ],
            formulaOrExample: {
              label: 'Lectura resilient',
              content: 'try {\n  const raw = localStorage.getItem(KEY);\n  return raw ? validate(JSON.parse(raw)) : DEFAULT;\n} catch { return DEFAULT; }',
              isCode: true
            },
            commonPitfall: 'Assumir que JSON.parse(localStorage.getItem(k)!) sempre retorna la forma exacta de la interfície TypeScript sense comprovar camps nous o nulls.'
          },
          exercises: [
            {
              id: 'prog-u4-l2-e1',
              type: 'multiple-choice',
              prompt: 'Què passa si un usuari té dades antigues a localStorage i en una actualització de l’app hi afegeixes un array nou (ex. mistakeQueue) sense comprovar-ne la presència?',
              options: [
                'L’aplicació pot llançar un TypeError en temps d’execució (Cannot read properties of undefined) quan intenti fer .map() o .filter() sobre mistakeQueue.',
                'TypeScript corregeix automàticament les dades al navegador de l’usuari.',
                'localStorage es buida sol cada mitjanit.',
                'JSON.parse afegeix arrays buits automàticament.'
              ],
              correctIndex: 0,
              explanation:
                'Els tipus de TypeScript desapareixen en temps d’execució; fusionar amb valors per defecte ({ ...DEFAULT, ...parsed }) protegeix contra migracions.'
            },
            {
              id: 'prog-u4-l2-e2',
              type: 'fill-blank',
              prompt: 'Completa el mètode per serialitzar un objecte JavaScript abans de desar-lo a localStorage.',
              before: 'localStorage.setItem("progres", JSON.',
              after: '(estat));',
              choices: ['stringify', 'parse', 'encode', 'serialize'],
              correctChoice: 'stringify',
              isCode: true,
              explanation:
                'localStorage només emmagatzema strings; cal JSON.stringify() per convertir objectes.'
            },
            {
              id: 'prog-u4-l2-e3',
              type: 'multiple-choice',
              prompt: 'Quan necessites guardar desenes de megabytes o dades estructurades consultables per índexs al client sense bloquejar el fil principal, què és preferible a localStorage?',
              options: [
                'IndexedDB (API asíncrona amb gran capacitat d’emmagatzematge)',
                'Cookies HTTP de 4 KB',
                'sessionStorage',
                'Variables CSS a :root'
              ],
              correctIndex: 0,
              explanation:
                'localStorage és síncron i limitat (~5 MB); IndexedDB és asíncron i suporta grans volums.'
            },
            {
              id: 'prog-u4-l2-e4',
              type: 'matching',
              prompt: 'Relaciona cada mecanisme del navegador amb la seva característica clau.',
              pairs: [
                { id: 'st1', left: 'localStorage', right: 'Persistent entre reinicis, síncron, ~5 MB' },
                { id: 'st2', left: 'sessionStorage', right: 'Només dura mentre la pestanya estigui oberta' },
                { id: 'st3', left: 'IndexedDB', right: 'Base de dades asíncrona de gran capacitat' },
                { id: 'st4', left: 'HttpOnly Cookie', right: 'Inaccessible des de JS, ideal per a sessions segures' }
              ],
              explanation:
                'Cada mecanisme respon a necessitats diferents de cicle de vida i seguretat.'
            }
          ]
        },
        {
          id: 'prog-u4-l3',
          number: '4.3',
          title: 'Seguretat al front-end: XSS, URLs i Content Security Policy',
          durationMinutes: 6,
          xpReward: 35,
          brief: {
            summary:
              'El risc principal al front-end és la injecció de codi (Cross-Site Scripting, XSS): executar scripts maliciosos procedents de dades no confiables. Utilitzar enllaços de dades segurs (textContent / JSX {}) escapa l’HTML automàticament, mentre que innerHTML o dangerouslySetInnerHTML obren portes a atacs si no es sanititzen.',
            keyConcepts: [
              {
                term: 'Validació d’URLs (javascript:)',
                definition: 'Mai passis una URL d’usuari a <a href={url}> sense verificar que comenci per https:// o http:// (evita href="javascript:alert(1)").'
              },
              {
                term: 'Content Security Policy (CSP)',
                definition: 'Capçalera HTTP que restringeix des de quins orígens es poden carregar scripts, estils i imatges.'
              }
            ],
            formulaOrExample: {
              label: 'Comprovació segura d’enllaç',
              content: 'const isSafeUrl = (u: string) => /^https?:\\/\\//i.test(u.trim());',
              isCode: true
            },
            commonPitfall: 'Renderitzar HTML generat per usuaris amb innerHTML o dangerouslySetInnerHTML sense una llibreria sanititzadora rigorosa com DOMPurify.'
          },
          exercises: [
            {
              id: 'prog-u4-l3-e1',
              type: 'multiple-choice',
              prompt: 'Quin vector d’atac XSS sovint passa desapercebut encara que React escapi automàticament el text dins de <div>{text}</div>?',
              options: [
                'Assignar una URL no validada que comença per "javascript:..." dins l’atribut href d’un enllaç <a href={userUrl}>.',
                'Passar un número enter dins de <span>{count}</span>.',
                'Utilitzar className dinàmiques amb Tailwind.',
                'Tenir un formulari amb type="email".'
              ],
              correctIndex: 0,
              explanation:
                'React escapa text entre etiquetes, però un href="javascript:..." s’executa en fer clic si no filtres el protocol.'
            },
            {
              id: 'prog-u4-l3-e2',
              type: 'fill-blank',
              prompt: 'Completa la propietat segura del DOM natiu que inserta text pla sense interpretar etiquetes HTML.',
              before: 'element.',
              after: ' = nomUsuari; // segur contra XSS',
              choices: ['textContent', 'innerHTML', 'outerHTML', 'insertAdjacentHTML'],
              correctChoice: 'textContent',
              isCode: true,
              explanation:
                'textContent tracta qualsevol cadena com a text literal, mai com a marcatge HTML executable.'
            },
            {
              id: 'prog-u4-l3-e3',
              type: 'multiple-choice',
              prompt: 'Què aconsegueix una política CSP (Content-Security-Policy) ben configurada?',
              options: [
                'Bloqueja l’execució de scripts inline no autoritzats i limita les càrregues externes a dominis de confiança, mitigant greument l’impacte d’un possible XSS.',
                'Comprimeix les imatges JPG automàticament.',
                'Substitueix la necessitat de TypeScript.',
                'Elimina la latència de xarxa.'
              ],
              correctIndex: 0,
              explanation:
                'CSP actua com a defensa en profunditat al navegador.'
            },
            {
              id: 'prog-u4-l3-e4',
              type: 'multiple-choice',
              prompt: 'Per què les claus secretes d’APIs de pagament o bases de dades mai no s’han de posar en variables VITE_* o codi client?',
              options: [
                'Perquè tot el codi enviat al navegador és públic i qualsevol persona el pot inspeccionar a les DevTools.',
                'Perquè Vite no suporta fitxers .env.',
                'Perquè ocupen massa espai a la memòria cau.',
                'Només és un problema si s’usa CSS Grid.'
              ],
              correctIndex: 0,
              explanation:
                'Els secrets han de viure sempre en un servidor proxy (/api/*) i mai al bundle de client.'
            }
          ]
        },
        {
          id: 'prog-u4-l4',
          number: '4.4',
          title: 'Rendiment real i mètriques Core Web Vitals',
          durationMinutes: 6,
          xpReward: 40,
          brief: {
            summary:
              'Un front-end d’alta qualitat mesura el seu rendiment amb tres indicadors centrals (Core Web Vitals): LCP (velocitat de càrrega de l’element principal visible, ≤ 2,5 s), INP (resposta a cada interacció de l’usuari fins al següent pintat, ≤ 200 ms) i CLS (estabilitat visual sense salts inesperats, ≤ 0,1).',
            keyConcepts: [
              {
                term: 'Evitar CLS (Layout Shift)',
                definition: 'Reserva sempre espai explícit (aspect-ratio o width/height) per a contingut dinàmic i tipografies amb font-display: swap.'
              },
              {
                term: 'Code Splitting (lazy)',
                definition: 'Dividir rutes o mòduls pesants amb import() dinàmic evita descarregar JavaScript innecessari en el primer pintat.'
              }
            ],
            formulaOrExample: {
              label: 'Llindars "Bo" de Google Core Web Vitals',
              content: 'LCP ≤ 2,5 s  ·  INP ≤ 200 ms  ·  CLS ≤ 0,1',
              isCode: false
            },
            commonPitfall: 'Bloquejar el fil principal durant més de 50 ms ("Long Tasks") en clicar un botó dispara la mètrica INP.'
          },
          exercises: [
            {
              id: 'prog-u4-l4-e1',
              type: 'matching',
              prompt: 'Relaciona cada Core Web Vital amb allò que mesura realment.',
              pairs: [
                { id: 'cw1', left: 'LCP (Largest Contentful Paint)', right: 'Temps fins que es renderitza el bloc principal visible' },
                { id: 'cw2', left: 'INP (Interaction to Next Paint)', right: 'Latència entre clic/tecla i resposta visual a pantalla' },
                { id: 'cw3', left: 'CLS (Cumulative Layout Shift)', right: 'Salts inesperats d’elements mentre carrega la pàgina' },
                { id: 'cw4', left: 'TTFB (Time to First Byte)', right: 'Temps de resposta inicial del servidor' }
              ],
              explanation:
                'Aquestes mètriques reflecteixen fidelment la percepció de rapidesa i solidesa de l’usuari.'
            },
            {
              id: 'prog-u4-l4-e2',
              type: 'multiple-choice',
              prompt: 'Què provoca un valor dolent de CLS (Cumulative Layout Shift) en obrir una web?',
              options: [
                'Banners o blocs que s’insereixen tard a sobre del contingut sense espai reservat, empenyent cap avall el text que l’usuari intentava llegir o clicar.',
                'Utilitzar una tipografia monospace.',
                'Tenir més de tres colors a la paleta.',
                'Desar dades a localStorage.'
              ],
              correctIndex: 0,
              explanation:
                'Reservar dimensions o mostrar esquelets estables manté el CLS proper a 0.'
            },
            {
              id: 'prog-u4-l4-e3',
              type: 'fill-blank',
              prompt: 'Indica el llindar recomanat per garantir una interactivitat instantània (INP bo).',
              before: 'Perquè la resposta a qualsevol clic o pulsació es percebi fluida, l’INP ha de mantenir-se igual o inferior a ',
              after: ' mil·lisegons.',
              choices: ['200', '1500', '2500', '5000'],
              correctChoice: '200',
              explanation:
                'Per sota de 200 ms, la interfície respon dins del llindar perceptiu d’immediatesa humana.'
            },
            {
              id: 'prog-u4-l4-e4',
              type: 'multiple-choice',
              prompt: 'Quina estratègia millora directament l’LCP i el temps d’execució inicial en una aplicació React gran?',
              options: [
                'Carregar diferidament (React.lazy / dynamic import) vistes secundàries o llibreries pesants que no es necessiten en el primer render.',
                'Posar totes les dades de tots els cursos dins del fitxer CSS.',
                'Afegir setTimeout de 2 segons abans del primer render.',
                'Desactivar la compressió HTTP.'
              ],
              correctIndex: 0,
              explanation:
                'Reduir el JavaScript inicial minimitza el temps de parseig i execució al fil principal.'
            }
          ]
        }
      ]
    }
  ]
};
