import { Course } from '../../types/curriculum';

export const cuinaCourse: Course = {
  id: 'cuina-intermedia',
  code: 'GAST-204',
  title: 'Cuina Intermèdia i Avançada: Tècnica, Química i Emulsió',
  subtitle: 'Termodinàmica aplicada, hidrocol·loides, fermentació i enginyeria del sabor',
  department: 'Facultat de Ciències Gastronòmiques',
  area: 'Ciència i Tècnica',
  ects: 9,
  level: 'Intermedi – Avançat · Grau',
  accentColor: '#B45309',
  description:
    'Formació completa en ciència i tècnica culinària per assolir criteri propi davant dels fogons. Abasta des de la transferència tèrmica i la reacció de Maillard fins a l’estabilitat col·loïdal de les emulsions, els hidrocol·loides moderns, la fermentació controlada, la panificació amb massa mare i el disseny de menús equilibrats.',
  learningOutcomes: [
    'Controlar els mecanismes de transferència de calor (conducció, convecció, radiació) i dirigir la reacció de Maillard i la caramel·lització.',
    'Formular i rescatar emulsions (O/W i W/O), lligams amilacis i gels d’hidrocol·loides (agar-agar, xantana, alginat càlcic).',
    'Aplicar coccions a baixa temperatura (sous-vide) amb rigor microbiològic i dissenyar fermentacions làctiques i enzimàtiques.',
    'Dominar la reologia del gluten, el temperat polimòrfic del cacau i l’arquitectura sensorial d’un menú complet.'
  ],
  bibliography: [
    'McGee, H. (2004). On Food and Cooking: The Science and Lore of the Kitchen. Scribner.',
    'Myhrvold, N. (2011). Modernist Cuisine: The Art and Science of Cooking. The Cooking Lab.',
    'Nosrat, S. (2017). Salt, Fat, Acid, Heat: Mastering the Elements of Good Cooking.',
    'Roca, J., & Brugués, S. (2013). La cuina al buit. Montagud Editores.'
  ],
  glossary: [
    {
      term: 'Reacció de Maillard',
      unitNumber: 1,
      definition: 'Conjunt de reaccions no enzimàtiques entre grups amino d’aminoàcids i carbonils de sucres reductors a partir de 140 °C en baixa activitat d’aigua.',
      referenceFormula: 'Aminoàcid + Sucre reductor (T ≥ 140 °C, baixa aw) → Melanoidines + Volàtils'
    },
    {
      term: 'Conductivitat tèrmica (k)',
      unitNumber: 1,
      definition: 'Capacitat d’un material de transferir calor per conducció. El coure (~400 W/m·K) i l’alumini (~237 W/m·K) responen molt més ràpidament que l’acer inoxidable (~15 W/m·K).',
      referenceFormula: 'Coure > Alumini > Ferro colat > Acer inoxidable'
    },
    {
      term: 'Emulsió O/W vs. W/O',
      unitNumber: 2,
      definition: 'O/W (oli en aigua, com maionesa i llet) té fase contínua aquosa; W/O (aigua en oli, com mantega i vinagreta inversa) té fase contínua greixosa.',
      referenceFormula: 'Fase dispersa + Fase contínua + Tensioactiu amfifílic + Cisallament'
    },
    {
      term: 'Hidrocol·loides i sinèresi',
      unitNumber: 2,
      definition: 'Polímers capaços de retenir grans volums d’aigua formant gels o augmentant la viscositat. La sinèresi és l’exsudació d’aigua d’un gel rígid com l’agar-agar.',
      referenceFormula: 'Agar hidratat a ≥90 °C → Gel termo-reversible a ~38 °C'
    },
    {
      term: 'Fermentació làctica i Koji',
      unitNumber: 3,
      definition: 'Mentre els Lactobacillus acidifiquen medi salí a pH < 4,5, Aspergillus oryzae (koji) segrega amilases i proteases que converteixen midons i proteïnes en sucres i glutamat.',
      referenceFormula: 'Midó + α-amilasa → Glucosa | Proteïna + Proteasa → Aminoàcids (Umami)'
    },
    {
      term: 'Polimorfisme de la mantega de cacau',
      unitNumber: 4,
      definition: 'La xocolata pot cristal·litzar en 6 formes (I–VI). Només la forma V (fusió ~34 °C) aporta brillantor setinada, trencament net ("snap") i resistència al fat bloom.',
      referenceFormula: 'Temperat fosc: 45–50 °C (fusió) → 27–28 °C (nucleació) → 31–32 °C (treball)'
    }
  ],
  units: [
    {
      id: 'cuina-u1',
      number: 1,
      title: 'Termodinàmica del sabor i reaccions químiques',
      objective: 'Dominar la transferència de calor, el daurat proteic, l’extracció de col·lagen i els fons.',
      lessons: [
        {
          id: 'cuina-u1-l1',
          number: '1.1',
          title: 'Reacció de Maillard vs. caramel·lització',
          durationMinutes: 7,
          xpReward: 25,
          brief: {
            summary:
              'El daurat dels aliments respon a dues rutes químiques diferents. La caramel·lització és la piròlisi exclusiva dels sucres a altes temperatures (~160–185 °C segons el sucre: la fructosa caramel·litza a 110 °C, la sacarosa a 160 °C). La reacció de Maillard requereix aminoàcids i sucres reductors, i s’accelera entre 140 °C i 175 °C quan la superfície està seca i el pH tendeix a alcalí.',
            keyConcepts: [
              {
                term: 'Barrera dels 100 °C',
                definition: 'Mentre hi hagi aigua líquida a la superfície, l’evaporació bloqueja la temperatura a 100 °C i impedeix el daurat.'
              },
              {
                term: 'Efecte del pH alcalí',
                definition: 'Un medi bàsic (p. ex. bicarbonat sòdic a la ceba o en pretzels) desprotona els grups amino i accelera Maillard fins a 5 vegades.'
              },
              {
                term: 'Sucres reductors vs. sacarosa',
                definition: 'La glucosa, fructosa, maltosa i lactosa reaccionen directament en Maillard; la sacarosa necessita hidrolitzar-se primer.'
              }
            ],
            formulaOrExample: {
              label: 'Finestra tèrmica de control',
              content: '100 °C (evaporació) → 140–175 °C (Maillard òptim) → >195 °C (piròlisi amarga i acrilamida)',
              isCode: false
            },
            commonPitfall: 'Sobrepoblar la paella fa baixar la temperatura del metall i acumula vapor, convertint un saltat de Maillard en una cocció bullida grisa.'
          },
          exercises: [
            {
              id: 'cuina-u1-l1-e1',
              type: 'multiple-choice',
              prompt: 'Per què una carn humida posada en una paella calenta triga molt a agafar color torrat i tendeix a grisos?',
              options: [
                'Perquè l’evaporació de l’aigua superficial manté la temperatura a 100 °C i impedeix assolir els 140 °C de Maillard.',
                'Perquè l’aigua dissol completament les proteïnes miofibril·lars abans que coagulin.',
                'Perquè la caramel·lització només ocorre en absència d’oxigen.',
                'Perquè l’oli es solidifica quan entra en contacte amb el vapor.'
              ],
              correctIndex: 0,
              explanation:
                'L’entalpia de vaporització consumeix tota la calor disponible fins que la superfície s’eixuga i pot superar els 100 °C.'
            },
            {
              id: 'cuina-u1-l1-e2',
              type: 'interactive-lab',
              labType: 'maillard',
              prompt: 'Calibra el laboratori tèrmic de la paella per aconseguir una reacció de Maillard neta sense carbonitzar.',
              instruction: 'Ajusta la temperatura superficial i la humitat per entrar dins la finestra òptima de daurat.',
              targetDescription: 'Objectiu: Temperatura entre 145 °C i 175 °C amb humitat superficial ≤ 20%.',
              explanation:
                'Entre 145 °C i 175 °C amb superfície eixuta es formen melanoidines complexes sense generar compostos amargs ni fum excessiu.'
            },
            {
              id: 'cuina-u1-l1-e3',
              type: 'fill-blank',
              prompt: 'Completa el principi químic que diferencia Maillard de la caramel·lització.',
              before: 'A diferència de la caramel·lització, que només implica sucres, la reacció de Maillard necessita sucres reductors i ',
              after: ' per generar compostos aromàtics.',
              choices: ['aminoàcids', 'midó cru', 'àcid acètic', 'clorofil·la'],
              correctChoice: 'aminoàcids',
              explanation:
                'Els grups amino de les proteïnes o pèptids reaccionen amb el grup carbonil dels sucres reductors.'
            },
            {
              id: 'cuina-u1-l1-e4',
              type: 'token-builder',
              prompt: 'Ordena la seqüència tècnica correcta per marcar un filet de vedella amb crosta uniforme.',
              instruction: 'Toca els passos en ordre cronològic.',
              tokens: [
                'Eixugar amb paper',
                'Escalfar paella amb oli',
                'Marcar sense moure 90 s',
                'Girar i afegir mantega al final'
              ],
              correctSequence: [
                'Eixugar amb paper',
                'Escalfar paella amb oli',
                'Marcar sense moure 90 s',
                'Girar i afegir mantega al final'
              ],
              separator: ' → ',
              explanation:
                'La mantega conté sòlids làctics i aigua; afegir-la al final evita que es cremin les proteïnes de la llet.'
            }
          ]
        },
        {
          id: 'cuina-u1-l2',
          number: '1.2',
          title: 'Desnaturalització i contracció proteica',
          durationMinutes: 7,
          xpReward: 25,
          brief: {
            summary:
              'Les proteïnes musculars es despleguen i formen una xarxa que expulsa aigua a mesura que puja la temperatura interna. Entre 50 °C i 60 °C coagula la miosina conservant la tendresa; a partir de 66–70 °C l’actina s’encongeix severament i asseca el múscul. Per contra, en talls rics en teixit connectiu, el col·lagen es dissol en gelatina entre 72 °C i 85 °C amb temps i humitat.',
            keyConcepts: [
              {
                term: 'Miosina vs. Actina',
                definition: 'La miosina coagula cap als 50–55 °C retenint sucositat; l’actina es contreu fortament a partir de 68 °C.'
              },
              {
                term: 'Hidròlisi del col·lagen',
                definition: 'Les molècules de tropocol·lagen es desenrotllen i s’hidraten donant gelatina que lubrifica la boca.'
              },
              {
                term: 'Efecte de la sal prèvia (dry brining)',
                definition: 'Salar la carn 12–24 h abans dissol parcialment la miosina i augmenta la retenció d’aigua durant la cocció.'
              }
            ],
            formulaOrExample: {
              label: 'Punts de referència tèrmica (vedella)',
              content: '54 °C (Sagnant) · 60 °C (Al punt) · >70 °C (Contracció severa d’actina)',
              isCode: false
            },
            commonPitfall: 'Tallar una peça acabada de rostir sense 5–10 minuts de repòs expulsa els sucs pel gradient tèrmic intern.'
          },
          exercises: [
            {
              id: 'cuina-u1-l2-e1',
              type: 'matching',
              prompt: 'Relaciona cada component proteic o fase amb el seu comportament tèrmic.',
              pairs: [
                { id: 'p1', left: 'Miosina (~50–55 °C)', right: 'Coagulació suau que reté sucositat' },
                { id: 'p2', left: 'Actina (>68 °C)', right: 'Contracció forta i expulsió de líquids' },
                { id: 'p3', left: 'Col·lagen (75–85 °C humit)', right: 'Conversió lenta en gelatina soluble' },
                { id: 'p4', left: 'Repòs post-cocció', right: 'Redistribució capil·lar dels sucs interns' }
              ],
              explanation:
                'La finestra de cada proteïna dicta si un tall demana cocció ràpida a baixa T o bressatge llarg.'
            },
            {
              id: 'cuina-u1-l2-e2',
              type: 'multiple-choice',
              prompt: 'Què aconsegueix salar un pit de pollastre o un entrecot diverses hores abans de coure’l (salmorra seca)?',
              options: [
                'La sal penetra per difusió i desestabilitza parcialment els filaments de miosina, creant una matriu que reté més humitat durant la cocció.',
                'La sal evapora tota l’aigua de l’interior perquè quedi totalment sec.',
                'Impedeix que la superfície assoleixi els 100 °C.',
                'Transforma el greix saturat en carbohidrats.'
              ],
              correctIndex: 0,
              explanation:
                'El clorur de sodi modifica les càrregues electrostàtiques de les proteïnes musculars, incrementant la capacitat de retenció hídrica.'
            },
            {
              id: 'cuina-u1-l2-e3',
              type: 'fill-blank',
              prompt: 'Selecciona la proteïna estructural que converteix un tall dur en melós dins d’un estofat.',
              before: 'La calor humida prolongada trenca la triple hèlice del ',
              after: ' i el transforma en gelatina que lubrifica la boca.',
              choices: ['col·lagen', 'glucogen', 'midó', 'àcid oleic'],
              correctChoice: 'col·lagen',
              explanation:
                'Els tendons i fàscies riques en col·lagen requereixen hores de calor humida per hidrolitzar-se.'
            },
            {
              id: 'cuina-u1-l2-e4',
              type: 'multiple-choice',
              prompt: 'Per què el peix blanc com el lluç o el bacallà es passa de punt molt més ràpidament que la vedella?',
              options: [
                'Perquè té làmines musculars curtes i un col·lagen molt làbil que es dissol ja cap als 45–50 °C.',
                'Perquè conté el triple de ferro que la carn vermella.',
                'Perquè l’actina del peix coagula a 120 °C.',
                'Perquè no conté aigua intracel·lular.'
              ],
              correctIndex: 0,
              explanation:
                'Els animals marins d’aigües fredes tenen un col·lagen amb menys enllaços creuats; passar dels 54–56 °C al cor desfà les làmines i les resseca.'
            }
          ]
        },
        {
          id: 'cuina-u1-l3',
          number: '1.3',
          title: 'Fons foscos, desgreixatge i reduccions',
          durationMinutes: 7,
          xpReward: 30,
          brief: {
            summary:
              'Un fons fosc clàssic es construeix en tres fases: torrat d’ossos i mirepoix al forn per activar Maillard, desglacejat dels sucs adherits i extracció partint d’aigua freda a un bull gairebé imperceptible (90–95 °C). Bullir violentament emulsiona greix i albúmina i enterboleix el brou.',
            keyConcepts: [
              {
                term: 'Extracció en fred',
                definition: 'Començar amb aigua freda permet que les proteïnes solubles surtin lentament i coagulin com a escuma fàcil de retirar.'
              },
              {
                term: 'Desglacejat',
                definition: 'Dissoldre amb vi o aigua els compostos aromàtics adherits a la safata de rostir.'
              },
              {
                term: 'Clarificació per balsa proteica',
                definition: 'En un consomé, la clara d’ou i carn picada atrapen micropartícules en suspensió quan pugen a 75–85 °C.'
              }
            ],
            formulaOrExample: {
              label: 'Proporció clàssica de Mirepoix',
              content: '50% Ceba · 25% Pastanaga · 25% Api (en pes)',
              isCode: false
            },
            commonPitfall: 'Afegir sal a un fons que posteriorment es reduirà a demi-glace multiplica la salinitat fins a fer-lo immenjable.'
          },
          exercises: [
            {
              id: 'cuina-u1-l3-e1',
              type: 'multiple-choice',
              prompt: 'Per què un fons clàssic mai no s’ha de salar gaire durant l’extracció inicial?',
              options: [
                'Perquè en reduir-lo posteriorment per concentrar-lo, l’aigua s’evapora però la sal roman intacta i es multiplica la salinitat.',
                'Perquè la sal impedeix que el col·lagen es dissolgui.',
                'Perquè la sal evapora els compostos aromàtics de la pastanaga.',
                'Perquè els ossos absorbeixen la sal i es desfan.'
              ],
              correctIndex: 0,
              explanation:
                'Reduir un fons a 1/4 del volum inicial multiplica per 4 la concentració de sal.'
            },
            {
              id: 'cuina-u1-l3-e2',
              type: 'token-builder',
              prompt: 'Construeix el flux canònic d’elaboració d’un fons fosc de vedella.',
              instruction: 'Ordena les operacions tècniques de principi a fi.',
              tokens: [
                'Rostir ossos a 200 °C',
                'Afegir mirepoix al final del torrat',
                'Desglacejar la safata amb vi negre',
                'Cobrir amb aigua freda i coure a 92 °C',
                'Escumar i colar per estamenya'
              ],
              correctSequence: [
                'Rostir ossos a 200 °C',
                'Afegir mirepoix al final del torrat',
                'Desglacejar la safata amb vi negre',
                'Cobrir amb aigua freda i coure a 92 °C',
                'Escumar i colar per estamenya'
              ],
              separator: ' → ',
              explanation:
                'Els ossos necessiten més temps de forn que les verdures; després recuperem el fons desglacejant, extreiem a foc suau i filtrem.'
            },
            {
              id: 'cuina-u1-l3-e3',
              type: 'fill-blank',
              prompt: 'Completa la proporció estàndard francesa de la mirepoix aromàtica.',
              before: 'Una mirepoix equilibrada es compon d’un 50% de ceba, un 25% de pastanaga i un 25% d’',
              after: '.',
              choices: ['api', 'porro', 'tomàquet', 'all'],
              correctChoice: 'api',
              explanation:
                'Regla 2:1:1 en pes: dues parts de ceba, una de pastanaga i una d’api.'
            },
            {
              id: 'cuina-u1-l3-e4',
              type: 'multiple-choice',
              prompt: 'Què passa si deixem bullir un brou de peix (fumet) durant més de 45 minuts a foc fort?',
              options: [
                'Les espines alliberen compostos calcaris i amargs i el bull violent enterboleix el fumet.',
                'El fumet duplica el seu sabor fresc de marisc.',
                'El col·lagen de peix necessita almenys 4 hores per fondre’s.',
                'El vi blanc es converteix en sucre caramel·litzat.'
              ],
              correctIndex: 0,
              explanation:
                'El col·lagen de peix s’extreu ràpidament: un fumet perfecte només necessita 20–25 minuts de cocció suau.'
            }
          ]
        },
        {
          id: 'cuina-u1-l4',
          number: '1.4',
          title: 'Conducció, convecció i radiació en cocció',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'Triar l’estri i el mètode de cocció equival a triar com viatja l’energia. La conducció (paella de coure o ferro) transfereix calor per contacte directe; la convecció (aire d’un forn ventilat, aigua o oli) ho fa mitjançant corrents de fluid; la radiació (brasa o grill) emet infrarojos directament sense medi.',
            keyConcepts: [
              {
                term: 'Capacitat calorífica vs. Conductivitat',
                definition: 'El ferro colat condueix lentament però emmagatzema molta energia tèrmica (no es refreda en posar un filet); el coure respon a l’instant.'
              },
              {
                term: 'Fregit per immersió (175–185 °C)',
                definition: 'La pressió del vapor que surt de l’aliment impedeix que l’oli entri dins l’arrebossat mentre mantinguem la temperatura.'
              }
            ],
            formulaOrExample: {
              label: 'Escala de conductivitat (W/m·K)',
              content: 'Coure (~400) > Alumini (~237) > Ferro colat (~55) > Acer inoxidable (~15)',
              isCode: false
            },
            commonPitfall: 'Fregir en oli massa tebi (<155 °C) redueix la sortida de vapor i deixa el producte xop d’oli per capil·laritat.'
          },
          exercises: [
            {
              id: 'cuina-u1-l4-e1',
              type: 'matching',
              prompt: 'Relaciona cada fenomen culinari amb el mecanisme de transferència tèrmica dominant.',
              pairs: [
                { id: 'tr1', left: 'Marcat d’un entrecot en paella de ferro', right: 'Conducció directa metall-carn' },
                { id: 'tr2', left: 'Forn amb turbina d’aire calent', right: 'Convecció forçada' },
                { id: 'tr3', left: 'Gratinat sota resistència encesa', right: 'Radiació infraroja' },
                { id: 'tr4', left: 'Escalfament en microones', right: 'Fricció dipolar de molècules d’aigua' }
              ],
              explanation:
                'Entendre el mecanisme dominant permet compensar els punts freds de cada tècnica.'
            },
            {
              id: 'cuina-u1-l4-e2',
              type: 'multiple-choice',
              prompt: 'Per què les paelles professionals d’acer inoxidable solen portar un nucli gruixut d’alumini o coure al fons (base difusora)?',
              options: [
                'Perquè l’acer inoxidable és molt durador i no reactiu, però pèssim conductor; el nucli intern reparteix la calor sense punts calents.',
                'Per fer la paella més lleugera.',
                'Perquè l’acer inoxidable és tòxic en contacte directe amb la flama.',
                'Per evitar que funcioni en plaques d’inducció.'
              ],
              correctIndex: 0,
              explanation:
                'Les construccions tricapa (clad) combinen la inèrcia química de l’acer amb la conductivitat de l’alumini o coure.'
            },
            {
              id: 'cuina-u1-l4-e3',
              type: 'fill-blank',
              prompt: 'Completa el mecanisme que evita que un bon fregit absorbeixi oli en excés.',
              before: 'A 180 °C, la sortida contínua de ',
              after: ' des de l’interior de l’aliment crea una pressió positiva que repel·leix l’entrada d’oli.',
              choices: ['vapor d’aigua', 'nitrogen', 'midó sec', 'diòxid de sofre'],
              correctChoice: 'vapor d’aigua',
              explanation:
                'Quan s’apaga el bombolleig i refreda l’aliment sobre paper, l’oli superficial pot entrar si es deixa dins l’oli tebi.'
            },
            {
              id: 'cuina-u1-l4-e4',
              type: 'multiple-choice',
              prompt: 'Per què es recomana la doble cocció (130 °C primer, i després 190 °C) en les patates fregides d’estil belga?',
              options: [
                'La primera cocció gelatiniza el midó intern i eixuga la pell; la segona forma una crosta vitrificada cruixent de llarga durada.',
                'Per eliminar tot el midó de la patata.',
                'Perquè a 130 °C la patata s’endureix com la pedra.',
                'Per reduir el consum d’oli a zero.'
              ],
              correctIndex: 0,
              explanation:
                'La doble fritura separa la cocció interna de la formació de la crosta deshidratada exterior.'
            }
          ]
        }
      ]
    },
    {
      id: 'cuina-u2',
      number: 2,
      title: 'Emulsions, lligams i hidrocol·loides moderns',
      objective: 'Estabilitzar sistemes bifàsics, dominar midons i aplicar gelificants de precisió.',
      lessons: [
        {
          id: 'cuina-u2-l1',
          number: '2.1',
          title: 'Emulsions estables vs. inestables',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'L’aigua i el greix són immiscibles. Per formar una emulsió (maionesa, vinagreta), dispersem microgotícules d’una fase dins l’altra. Sense tensioactius amfifílics (lecitina, caseïna, mucílags), la coalescència trenca l’emulsió ràpidament.',
            keyConcepts: [
              {
                term: 'Molècules amfifíliques',
                definition: 'Tenen un cap hidròfil (aigua) i una cua lipòfila (greix), formant una pel·lícula protectora al voltant de cada gotícula.'
              },
              {
                term: 'Viscositat per empaquetament',
                definition: 'Una maionesa és espessa no per greix sòlid, sinó perquè les gotes d’oli (fins al 75–80%) estan tan apretades que no poden lliscar.'
              }
            ],
            formulaOrExample: {
              label: 'Tensioactius naturals habituals',
              content: 'Lecitina (rovell d’ou) · Mucílags (mostassa) · Caseïna (làctics) · Proteïnes de l’all',
              isCode: false
            },
            commonPitfall: 'Afegir massa oli de cop a l’inici supera el volum de fase aquosa disponible i inverteix o talla l’emulsió.'
          },
          exercises: [
            {
              id: 'cuina-u2-l1-e1',
              type: 'multiple-choice',
              prompt: 'Per què s’ha d’afegir l’oli en un fil fi a l’inici de fer una maionesa tradicional?',
              options: [
                'Perquè la fase contínua aquosa pugui envoltar i dispersar gotes minúscules d’oli abans que s’inverteixi l’emulsió.',
                'Perquè la lecitina necessita oxidar-se lentament amb l’aire.',
                'Perquè si entra massa oli de cop el vinagre s’evapora.',
                'Per evitar que el rovell cogui per fricció.'
              ],
              correctIndex: 0,
              explanation:
                'Sense prou dispersió inicial, les gotes d’oli s’ajunten per coalescència i se separen.'
            },
            {
              id: 'cuina-u2-l1-e2',
              type: 'matching',
              prompt: 'Emparella cada preparació amb el seu agent emulsionant principal.',
              pairs: [
                { id: 'em1', left: 'Maionesa clàssica', right: 'Lecitina del rovell d’ou' },
                { id: 'em2', left: 'Vinagreta lligada', right: 'Mucílags de la mostassa' },
                { id: 'em3', left: 'Allioli tradicional', right: 'Fructans i proteïnes de l’all' },
                { id: 'em4', left: 'Beurre blanc', right: 'Caseïna i fosfolípids de la mantega' }
              ],
              explanation:
                'Cada salsa tradicional aprofita tensioactius amfifílics naturals.'
            },
            {
              id: 'cuina-u2-l1-e3',
              type: 'multiple-choice',
              prompt: 'Com es rescata una maionesa tallada per excés d’oli?',
              options: [
                'Posar una cullerada d’aigua tèbia o un nou rovell en un bol net i incorporar-hi la maionesa tallada a poc a poc tot batent.',
                'Afegir més oli fred ràpidament.',
                'Escalfar la barreja a 85 °C.',
                'Afegir sucre blanc per absorbir l’oli.'
              ],
              correctIndex: 0,
              explanation:
                'Restablir una petita base de fase aquosa lliure permet tornar a dispersar les gotes d’oli.'
            },
            {
              id: 'cuina-u2-l1-e4',
              type: 'fill-blank',
              prompt: 'Identifica la propietat molecular de la lecitina.',
              before: 'Una molècula amb un extrem soluble en aigua i un altre soluble en greix s’anomena ',
              after: '.',
              choices: ['amfifílica', 'hidròfoba', 'volàtil', 'isotònica'],
              correctChoice: 'amfifílica',
              explanation:
                'Les molècules amfifíliques redueixen la tensió interfacial entre aigua i oli.'
            }
          ]
        },
        {
          id: 'cuina-u2-l2',
          number: '2.2',
          title: 'Gelatinizació de midons i tipologia de roux',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'Els midons (blat, blat de moro, patata, arròs) espesseixen quan els grànuls absorbeixen aigua i s’inflen amb la calor (gelatinizació). En un roux, el greix separa els grans de farina per evitar grumolls; com més fosc es torra el roux, més dextrines aromàtiques té però menys capacitat espessidora.',
            keyConcepts: [
              {
                term: 'Amilosa vs. Amilopectina',
                definition: 'L’amilosa lineal forma gels ferms opacs en refredar-se (farina de blat); l’amilopectina ramificada aporta brillantor i transparència (tapioca, maizena).'
              },
              {
                term: 'Retrogradació',
                definition: 'En refredar un gel de midó, les cadenes d’amilosa es reordenen i expulsen aigua (procés pel qual el pa es torna dur).'
              }
            ],
            formulaOrExample: {
              label: 'Proporció de roux per a beixamel mitjana',
              content: '50 g mantega + 50 g farina per cada 1 L de llet (proporció 1:1 en pes)',
              isCode: false
            },
            commonPitfall: 'Bullir una salsa lligada amb midó pur de patata o maizena molta estona trenca els grànuls inflats i torna a aigualir la salsa.'
          },
          exercises: [
            {
              id: 'cuina-u2-l2-e1',
              type: 'multiple-choice',
              prompt: 'Per què un roux fosc espesseix menys que un roux blanc usant la mateixa quantitat de farina?',
              options: [
                'Perquè el torrat prolongat fragmenta les cadenes de midó en dextrines curtes amb menys capacitat de retenir aigua.',
                'Perquè la mantega s’evapora del tot.',
                'Perquè el gluten precipita al fons.',
                'Perquè el color fosc absorbeix menys calor.'
              ],
              correctIndex: 0,
              explanation:
                'La dextrinització sacrifica poder espessidor a canvi de notes complexes de fruit sec i caramel.'
            },
            {
              id: 'cuina-u2-l2-e2',
              type: 'fill-blank',
              prompt: 'Completa la tècnica correcta per lligar un brou amb midó de blat de moro.',
              before: 'El midó pur s’ha de dissoldre prèviament en un líquid ',
              after: ' (slurry) abans d’abocar-lo a la salsa calenta.',
              choices: ['fred', 'bullent', 'oliós', 'alcohòlic'],
              correctChoice: 'fred',
              explanation:
                'En líquid fred el midó queda en suspensió sense gelatinizar fins que es dispersa uniformement.'
            },
            {
              id: 'cuina-u2-l2-e3',
              type: 'multiple-choice',
              prompt: 'Quin fenomen explica que una beixamel feta amb farina de blat s’endureixi com un bloc quan es refreda a la nevera?',
              options: [
                'La retrogradació de les cadenes d’amilosa que s’associen entre si atrapant l’aigua en una xarxa rígida.',
                'La congelació de la mantega a +4 °C.',
                'L’evaporació espontània de la llet dins del recipient tancat.',
                'La fermentació de la lactosa.'
              ],
              correctIndex: 0,
              explanation:
                'Aquesta propietat de retrogradació és útil en croquetes, però poc desitjable en salses brillants de servei directe.'
            },
            {
              id: 'cuina-u2-l2-e4',
              type: 'token-builder',
              prompt: 'Ordena l’elaboració clàssica d’una velouté sense grumolls.',
              instruction: 'Construeix la seqüència correcta.',
              tokens: [
                'Fondre mantega a foc suau',
                'Coure farina fins a roux ros',
                'Deixar temperar el roux',
                'Afegir fons calent gradualment batent',
                'Bullir suau 10 minuts'
              ],
              correctSequence: [
                'Fondre mantega a foc suau',
                'Coure farina fins a roux ros',
                'Deixar temperar el roux',
                'Afegir fons calent gradualment batent',
                'Bullir suau 10 minuts'
              ],
              separator: ' → ',
              explanation:
                'Contrastar temperatures (roux temperat + líquid calent) evita la gelatinizació abrupta en grumolls.'
            }
          ]
        },
        {
          id: 'cuina-u2-l3',
          number: '2.3',
          title: 'Salses mare i emulsions càlides (holandesa i beurre blanc)',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'Les emulsions càlides treballen al llindar tèrmic de la coagulació proteica. En la holandesa, muntem un sabayó de rovell i reducció àcida a 58–65 °C per incorporar-hi mantega clarificada; en el beurre blanc, la mantega freda s’emulsiona dins una reducció calenta sense superar els 65–70 °C.',
            keyConcepts: [
              {
                term: 'Sabayó base',
                definition: 'Escuma tèbia de rovell i aigua/vinagre que augmenta el volum i estabilitza la incorporació del greix.'
              },
              {
                term: 'Mantega clarificada (Ghee)',
                definition: 'Elimina el ~16% d’aigua i les proteïnes de la mantega per obtenir un greix pur resistent a altes temperatures o emulsions precises.'
              }
            ],
            formulaOrExample: {
              label: 'Finestra crítica de l’holandesa',
              content: '58–65 °C (emulsió sedosa) | >72 °C (coagulació del rovell / ou remenat)',
              isCode: false
            },
            commonPitfall: 'Deixar la holandesa a prop d’un foc directe o al bany maria bullent la talla en segons.'
          },
          exercises: [
            {
              id: 'cuina-u2-l3-e1',
              type: 'multiple-choice',
              prompt: 'Per què s’afegeix una reducció de vinagre o llimona als rovells abans de muntar una holandesa?',
              options: [
                'Aporta aigua per formar la fase contínua i acidesa que modera la coagulació i equilibra el greix.',
                'Per blanquejar el color groc de la mantega.',
                'Per augmentar el punt d’ebullició a 130 °C.',
                'Per eliminar la lecitina de l’ou.'
              ],
              correctIndex: 0,
              explanation:
                'Sense fase aquosa suficient, l’emulsió es col·lapsa per excés de fase greixosa dispersa.'
            },
            {
              id: 'cuina-u2-l3-e2',
              type: 'matching',
              prompt: 'Associa cada salsa mare clàssica amb la seva base i lligam.',
              pairs: [
                { id: 'sm1', left: 'Beixamel', right: 'Llet + roux blanc' },
                { id: 'sm2', left: 'Velouté', right: 'Fons blanc + roux ros' },
                { id: 'sm3', left: 'Holandesa', right: 'Mantega clarificada + rovell d’ou' },
                { id: 'sm4', left: 'Espanyola', right: 'Fons fosc + roux fosc + tomàquet' }
              ],
              explanation:
                'La classificació d’Escoffier estructura tota la salsamenta francesa clàssica.'
            },
            {
              id: 'cuina-u2-l3-e3',
              type: 'fill-blank',
              prompt: 'Indica la temperatura límit de seguretat tèrmica per a una salsa holandesa.',
              before: 'Per evitar que el rovell coaguli i formi grumolls, la salsa holandesa no ha de superar els ',
              after: ' °C.',
              choices: ['70', '98', '120', '42'],
              correctChoice: '70',
              explanation:
                'A partir de 70–72 °C les proteïnes del rovell formen una xarxa rígida i expulsen el greix.'
            },
            {
              id: 'cuina-u2-l3-e4',
              type: 'multiple-choice',
              prompt: 'Què passa si un beurre blanc es reescalfa per sobre dels 80 °C abans de servir?',
              options: [
                'L’emulsió es trenca i se separa el greix fos del sèrum aquós.',
                'La salsa s’espesseix gràcies al midó de l’escalunya.',
                'Es transforma en una velouté.',
                'Recupera la seva textura sòlida.'
              ],
              correctIndex: 0,
              explanation:
                'Cal servir-lo temperat o mantenir-lo en un termo/bany tèrmic controlat a ~55–60 °C.'
            }
          ]
        },
        {
          id: 'cuina-u2-l4',
          number: '2.4',
          title: 'Hidrocol·loides moderns: agar-agar, xantana i esferificació',
          durationMinutes: 7,
          xpReward: 35,
          brief: {
            summary:
              'La cuina contemporània incorpora polisacàrids d’algues i fermentació per aconseguir textures impossibles amb midó o gelatina animal. La goma xantana espesseix en fred sense canviar el color ni el gust; l’agar-agar forma gels ferms que resisteixen fins a 85 °C; i l’alginat sòdic reticula instantàniament en presència d’ions calci (Ca²⁺).',
            keyConcepts: [
              {
                term: 'Gelatina animal vs. Agar-agar',
                definition: 'La gelatina animal es fon a la boca (~32 °C) i és elàstica; l’agar necessita bullir (~90 °C) per hidratar-se, gelifica a 38 °C i és trencadís i termoestable.'
              },
              {
                term: 'Goma Xantana (0,1%–0,4%)',
                definition: 'Fluid pseudoplàstic: manté partícules en suspensió en repòs, però es torna fluida en boca o sota cisallament.'
              }
            ],
            formulaOrExample: {
              label: 'Dosificacions orientatives en pes',
              content: 'Xantana: 0,2% (salses lleugeres) · Agar-agar: 0,8%–1,2% (gel ferm) · Alginat: 0,5% + Bany de calci 1%',
              isCode: false
            },
            commonPitfall: 'Dissoldre agar-agar en un líquid sense portar-lo a ebullició (>90 °C) impedeix que les cadenes es despleguin i el gel no qualla mai.'
          },
          exercises: [
            {
              id: 'cuina-u2-l4-e1',
              type: 'multiple-choice',
              prompt: 'Quin hidrocol·loide permet espessir en fred una vinagreta o un coulis de fruita mantenint la transparència i sense cap gust residual?',
              options: [
                'Goma xantana al 0,2%–0,3%',
                'Farina de blat crua al 5%',
                'Agar-agar sense escalfar',
                'Gelatina animal en fulles fredes'
              ],
              correctIndex: 0,
              explanation:
                'La goma xantana s’hidrata en fred amb túrmix i estabilitza emulsions i suspensions a dosis mínimes.'
            },
            {
              id: 'cuina-u2-l4-e2',
              type: 'matching',
              prompt: 'Associa cada hidrocol·loide amb el seu mecanisme d’activació o propietat singular.',
              pairs: [
                { id: 'hd1', left: 'Agar-agar', right: 'S’hidrata a ≥90 °C i es manté sòlid fins a ~80 °C' },
                { id: 'hd2', left: 'Alginat sòdic', right: 'Gelifica en fred per reacció iònica amb calci (Ca²⁺)' },
                { id: 'hd3', left: 'Gelatina porcina/bovina', right: 'Es fon a la temperatura corporal (~32 °C)' },
                { id: 'hd4', left: 'Goma xantana', right: 'Espessidor en fred amb comportament pseudoplàstic' }
              ],
              explanation:
                'Cada texturitzant té una finestra tèrmica i reològica específica.'
            },
            {
              id: 'cuina-u2-l4-e3',
              type: 'fill-blank',
              prompt: 'Identifica l’ió necessari perquè l’alginat formi la membrana de l’esferificació.',
              before: 'En l’esferificació directa, la gota amb alginat sòdic reacciona en caure dins d’un bany ric en ',
              after: '.',
              choices: ['calci', 'potassi', 'ferro', 'silici'],
              correctChoice: 'calci',
              explanation:
                'Els ions divalents Ca²⁺ enllacen dues cadenes d’alginat (model "ouera"), formant el gel instantani.'
            },
            {
              id: 'cuina-u2-l4-e4',
              type: 'multiple-choice',
              prompt: 'Per què un líquid molt àcid (pH < 3,5, com suc de llimona pur) o molt alcohòlic dona problemes a l’esferificació directa amb alginat?',
              options: [
                'L’acidesa baixa hidrata malament l’alginat i el calci pot precipitar o impedir la reticulació; en aquests casos es recorre a l’esferificació inversa o correcció de pH amb citrat sòdic.',
                'Perquè la llimona bull a 40 °C.',
                'Perquè l’àcid cítric converteix l’alginat en sucre.',
                'Perquè l’alginat només funciona amb aigua salada a 100 °C.'
              ],
              correctIndex: 0,
              explanation:
                'En l’esferificació inversa, el líquid àcid/alcohòlic porta el calci (gluconolactat) i es submergeix dins d’un bany d’alginat.'
            }
          ]
        }
      ]
    },
    {
      id: 'cuina-u3',
      number: 3,
      title: 'Cocció al buit, fermentacions i equilibri del gust',
      objective: 'Integrar precisió tèrmica sous-vide, conservació microbiana i química de l’umami.',
      lessons: [
        {
          id: 'cuina-u3-l1',
          number: '3.1',
          title: 'Baixa temperatura i pasteurització (Sous-Vide)',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'La cocció al buit substitueix els forns agressius per un bany termostatat a la temperatura exacta objectiu al cor del producte. La seguretat microbiològica respon a la integral temperatura × temps: mantenir 63 °C durant 35 minuts redueix els patògens igual que 74 °C instantanis.',
            keyConcepts: [
              {
                term: 'Reducció logarítmica 6D/7D',
                definition: 'Assegura la destrucció de bacteris vegetatius com Salmonella o Listeria sense sobrepassar la temperatura de contracció proteica.'
              },
              {
                term: 'Abatiment tèrmic',
                definition: 'Si no se serveix al moment, cal refredar de +65 °C a < +4 °C en menys de 90 minuts amb aigua i gel.'
              }
            ],
            formulaOrExample: {
              label: 'Refredament ràpid (cook-chill)',
              content: 'Bany a +63 °C → Xoc tèrmic en aigua amb gel fins a < +4 °C (< 90 min)',
              isCode: false
            },
            commonPitfall: 'Envasar al buit i mantenir aliments crus o poc cuits entre 5 °C i 54 °C durant hores afavoreix bacteris anaerobis perillosos.'
          },
          exercises: [
            {
              id: 'cuina-u3-l1-e1',
              type: 'multiple-choice',
              prompt: 'Per què després de coure un filet de porc a 61 °C al buit cal marcar-lo breument a la paella molt calenta?',
              options: [
                'Per generar la reacció de Maillard i aromes torrades a la superfície sense escalfar de més l’interior.',
                'Perquè a 61 °C el filet encara és cru per dins.',
                'Per eliminar l’oxigen residual de dins les fibres.',
                'Per fondre el col·lagen en 20 segons.'
              ],
              correctIndex: 0,
              explanation:
                'La bossa al bany d’aigua aporta uniformitat interna però zero reacció de Maillard.'
            },
            {
              id: 'cuina-u3-l1-e2',
              type: 'fill-blank',
              prompt: 'Completa la regla bàsica de pasteurització.',
              before: 'L’eliminació de patògens com la Salmonella depèn tant de la temperatura assolida com del ',
              after: ' de manteniment.',
              choices: ['temps', 'color del plàstic', 'tipus de sal', 'pH del gel'],
              correctChoice: 'temps',
              explanation:
                'Temperatura i temps són inversament proporcionals dins la corba de letalitat tèrmica.'
            },
            {
              id: 'cuina-u3-l1-e3',
              type: 'multiple-choice',
              prompt: 'Quina és la zona tèrmica de perill on es multipliquen més ràpidament els bacteris?',
              options: [
                'Entre 5 °C i 60 °C',
                'Entre -18 °C i 0 °C',
                'Entre 85 °C i 100 °C',
                'Per sobre de 121 °C'
              ],
              correctIndex: 0,
              explanation:
                'Travessar ràpidament la franja 5–60 °C durant l’abatiment és obligatori en seguretat alimentària.'
            },
            {
              id: 'cuina-u3-l1-e4',
              type: 'token-builder',
              prompt: 'Ordena el protocol segur d’una cocció sous-vide per a conservació refrigerada.',
              instruction: 'Col·loca les etapes en ordre.',
              tokens: [
                'Envasar al buit',
                'Pasteuritzar al bany termostatat',
                'Abatre en aigua amb gel fins a 3 °C',
                'Etiquetar i conservar refrigerat'
              ],
              correctSequence: [
                'Envasar al buit',
                'Pasteuritzar al bany termostatat',
                'Abatre en aigua amb gel fins a 3 °C',
                'Etiquetar i conservar refrigerat'
              ],
              separator: ' → ',
              explanation:
                'Garanteix la innocuïtat i allarga la vida útil sense alterar la textura.'
            }
          ]
        },
        {
          id: 'cuina-u3-l2',
          number: '3.2',
          title: 'Fermentació làctica controlada',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'La lactofermentació selecciona bacteris àcid-làctics (LAB) presents a la pell vegetal mitjançant un ambient anaeròbic i un 2%–3% de sal respecte al pes total. Els bacteris metabolitzen sucres en àcid làctic i baixen el pH per sota de 4,5, inhibint patògens.',
            keyConcepts: [
              {
                term: 'Càlcul sobre el pes total',
                definition: 'En salmorra, la sal es calcula sobre pes de vegetals + aigua perquè la concentració s’equilibra per osmosi.'
              },
              {
                term: 'Control de temperatura (18–22 °C)',
                definition: 'Massa fredor alenteix el procés; massa calor (>28 °C) estova les pectines i fa fermentats blans.'
              }
            ],
            formulaOrExample: {
              label: 'Càlcul de sal al 2%',
              content: '(800 g vegetals + 700 g aigua) × 0,02 = 30 g de sal marina sense iode',
              isCode: false
            },
            commonPitfall: 'Calcular la sal només sobre el pes de l’aigua deixa la salmorra insuficient un cop s’equilibra amb l’aigua de les verdures.'
          },
          exercises: [
            {
              id: 'cuina-u3-l2-e1',
              type: 'multiple-choice',
              prompt: 'Si tens 800 g de pastanagues i 700 g d’aigua per fer una salmorra al 2%, quants grams de sal calen?',
              options: [
                '30 g de sal (2% de 1.500 g totals)',
                '14 g de sal',
                '16 g de sal',
                '150 g de sal'
              ],
              correctIndex: 0,
              explanation:
                'L’equilibri osmòtic reparteix la sal entre l’aigua del pot i l’aigua interna de les pastanagues.'
            },
            {
              id: 'cuina-u3-l2-e2',
              type: 'fill-blank',
              prompt: 'Completa la condició ambiental necessària perquè no creixi floridura superficial.',
              before: 'Cal mantenir els vegetals submergits sota el líquid per assegurar un entorn ',
              after: ' (sense oxigen).',
              choices: ['anaeròbic', 'hiperoxigenat', 'alcalí', 'estèril a 140 °C'],
              correctChoice: 'anaeròbic',
              explanation:
                'Els bacteris làctics són anaerobis facultatius, mentre que les floridures necessiten oxigen.'
            },
            {
              id: 'cuina-u3-l2-e3',
              type: 'multiple-choice',
              prompt: 'Quin risc té fer servir aigua de l’aixeta amb molt clor o sal iodada?',
              options: [
                'Poden inhibir la població inicial de bacteris làctics.',
                'Acceleren la fermentació en dues hores.',
                'Converteixen l’àcid làctic en etanol.',
                'Tornen la verdura massa cruixent.'
              ],
              correctIndex: 0,
              explanation:
                'El clor és desinfectant i frena el desenvolupament de la microbiota beneficiosa.'
            },
            {
              id: 'cuina-u3-l2-e4',
              type: 'matching',
              prompt: 'Relaciona cada fenomen amb el seu paper a la fermentació làctica.',
              pairs: [
                { id: 'f1', left: 'Osmosi inicial de la sal', right: 'Extreu aigua cel·lular per crear salmorra' },
                { id: 'f2', left: 'Àcid làctic produït', right: 'Baixa el pH per sota de 4,5 i conserva' },
                { id: 'f3', left: 'Desprendiment de CO2', right: 'Bombolles actives els primers dies' },
                { id: 'f4', left: 'Refrigeració posterior', right: 'Alenteix el metabolisme al punt òptim' }
              ],
              explanation:
                'Un bon fermentat combina acidesa neta, textura ferma i complexitat aromàtica.'
            }
          ]
        },
        {
          id: 'cuina-u3-l3',
          number: '3.3',
          title: 'Fermentació enzimàtica amb Koji, miso i garum',
          durationMinutes: 7,
          xpReward: 35,
          brief: {
            summary:
              'A diferència de les fermentacions bacterianes àcides, l’Aspergillus oryzae (koji, cultivat tradicionalment sobre arròs o ordi) és una fàbrica d’enzims: produeix amilases (que trenquen midó en glucosa dolça) i proteases (que alliberen glutamat, l’essència de l’umami). És la base del miso, la salsa de soja, el sake i els garums moderns.',
            keyConcepts: [
              {
                term: 'Amilases i Proteases',
                definition: 'Els enzims actuen com a tisores moleculars fins i tot quan la temperatura supera els 55–60 °C (com en els garums ràpids en càmera calenta).'
              },
              {
                term: 'Reacció de Maillard lenta',
                definition: 'Els sucres i aminoàcids lliures generats pel koji reaccionen lentament durant mesos donant el color fosc i aroma caramel·litzat al miso madur.'
              }
            ],
            formulaOrExample: {
              label: 'Proporcions base de miso / shio-koji',
              content: 'Shio-koji: 200 g arròs koji + 250 ml aigua + 60 g sal (10–14 dies a 25 °C)',
              isCode: false
            },
            commonPitfall: 'Superar els 65 °C durant el cultiu mata el fong viu i desnaturalitza els enzims si s’arriba a 80 °C.'
          },
          exercises: [
            {
              id: 'cuina-u3-l3-e1',
              type: 'multiple-choice',
              prompt: 'Quina és la funció principal de les proteases segregades per Aspergillus oryzae (koji) en un miso o un garum de carn?',
              options: [
                'Trencar les proteïnes complexes en aminoàcids lliures (especialment àcid glutàmic), multiplicant l’umami i fent la pasta digerible.',
                'Convertir tota la sal en sucre blanc.',
                'Acidificar el medi fins a pH 2 mitjançant àcid acètic.',
                'Solidificar el greix animal a temperatura ambient.'
              ],
              correctIndex: 0,
              explanation:
                'Les proteïnes senceres no tenen gust d’umami; només quan les proteases alliberen aminoàcids individuals activen els receptors gustatius.'
            },
            {
              id: 'cuina-u3-l3-e2',
              type: 'fill-blank',
              prompt: 'Identifica el grup d’enzims que converteix el midó de l’arròs en sucres simples dolços.',
              before: 'Les ',
              after: ' del koji hidrolitzen les cadenes de midó en maltosa i glucosa, aportant dolçor natural a l’amazake o al miso.',
              choices: ['amilases', 'lipases', 'peroxidases', 'lactases'],
              correctChoice: 'amilases',
              explanation:
                'Les amilases trenquen els enllaços glucosídics del midó en sucres fermentables i dolços.'
            },
            {
              id: 'cuina-u3-l3-e3',
              type: 'multiple-choice',
              prompt: 'Per què marinar una peça de carn o peix amb shio-koji durant 24 hores fa que es dauri molt més de pressa a la paella?',
              options: [
                'Perquè el shio-koji aporta sucres simples i aminoàcids lliures directament a la superfície, accelerant la reacció de Maillard.',
                'Perquè la sal del shio-koji crema el ferro de la paella.',
                'Perquè asseca el centre de la carn a 0% d’humitat.',
                'Perquè el fong crea una capa metàl·lica conductora.'
              ],
              correctIndex: 0,
              explanation:
                'Tenir els dos reactius de Maillard ja predigerits en superfície redueix el temps i temperatura necessaris per aconseguir un torrat intens.'
            },
            {
              id: 'cuina-u3-l3-e4',
              type: 'token-builder',
              prompt: 'Ordena la seqüència de transformació bioquímica en l’elaboració d’un miso o salsa de soja.',
              instruction: 'Col·loca les etapes en ordre.',
              tokens: [
                'Inocular cereal cuit amb Aspergillus oryzae',
                'Producció d’amilases i proteases',
                'Mescla amb llegum cuit i salmarra',
                'Hidròlisi lenta en aminoàcids i sucres',
                'Maduració amb notes de Maillard'
              ],
              correctSequence: [
                'Inocular cereal cuit amb Aspergillus oryzae',
                'Producció d’amilases i proteases',
                'Mescla amb llegum cuit i salmarra',
                'Hidròlisi lenta en aminoàcids i sucres',
                'Maduració amb notes de Maillard'
              ],
              separator: ' → ',
              explanation:
                'El procés uneix enzymologia fúngica i maduració química lenta.'
            }
          ]
        },
        {
          id: 'cuina-u3-l4',
          number: '3.4',
          title: 'Equilibri gustatiu: àcid, greix, sal i umami',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'Un plat tècnicament impecable fracassa si l’arquitectura sensorial és desequilibrada. La sal suprimeix l’amargor i potencia els aromes; el greix transporta compostos liposolubles; l’àcid talla la pesadesa i estimula la salivació; i l’umami aporta profunditat sinèrgica quan combinem glutamats amb nucleòtids (bolets, peix, carn).',
            keyConcepts: [
              {
                term: 'Sinergia d’umami (×8)',
                definition: 'Combinar àcid glutàmic (tomàquet, parmesà, soja) amb IMP/GMP (bolets xiitake, anxoves, dashi de bonítol) multiplica la resposta receptora.'
              },
              {
                term: 'Acidesa oculta vs. brillant',
                definition: 'El vi reduït a l’inici integra l’acidesa al fons; unes gotes de llimona o vinagre al final aporten frescor immediata.'
              }
            ],
            formulaOrExample: {
              label: 'Matriu de diagnòstic sensorial',
              content: 'Massa gras → Àcid · Massa àcid → Greix/Dolç · Pla malgrat sal → Acidesa o Umami',
              isCode: false
            },
            commonPitfall: 'Intentar arreglar un plat "pla" afegint cada cop més sal quan el que realment hi falta és un contrapunt àcid o aromàtic.'
          },
          exercises: [
            {
              id: 'cuina-u3-l4-e1',
              type: 'multiple-choice',
              prompt: 'Tastes una crema de llenties ben salada i sedosa, però notes que resulta plana i pesada en boca. Què li falta amb més probabilitat?',
              options: [
                'Un toc d’acidesa (p. ex. vinagre de xerès o llimona) per equilibrar la densitat del midó i el greix.',
                'Més sal fina.',
                'Més mantega sense sal.',
                'Bullir-la vint minuts més.'
              ],
              correctIndex: 0,
              explanation:
                'L’acidesa desperta els receptors i dóna nitidesa als aromes de fons.'
            },
            {
              id: 'cuina-u3-l4-e2',
              type: 'multiple-choice',
              prompt: 'Per què un dashi japonès tradicional (alga kombu + flocs de bonítol katsuobushi) té tant d’umami amb tan pocs ingredients?',
              options: [
                'Per la sinergia bioquímica entre el glutamat de l’alga kombu i l’inosinat (IMP) del peix fumat.',
                'Perquè el kombu conté molta sacarosa.',
                'Perquè bull durant sis hores.',
                'Per l’emulsió d’oli de peix.'
              ],
              correctIndex: 0,
              explanation:
                'Els receptors T1R1/T1R3 de l’umami s’activen exponencialment en presència simultània de glutamat i nucleòtids.'
            },
            {
              id: 'cuina-u3-l4-e3',
              type: 'fill-blank',
              prompt: 'Completa el paper sensorial del greix en la degustació.',
              before: 'Com que molts compostos aromàtics són liposolubles, el ',
              after: ' actua com a vehicle i allarga la persistència del sabor al paladar.',
              choices: ['greix', 'midó', 'bicarbonat', 'gel'],
              correctChoice: 'greix',
              explanation:
                'El greix recobreix la mucosa oral i allibera progressivament les molècules volàtils.'
            },
            {
              id: 'cuina-u3-l4-e4',
              type: 'matching',
              prompt: 'Diagnostica i corregeix cada desequilibri gustatiu en un plat acabat.',
              pairs: [
                { id: 'eq1', left: 'Salsa massa pesada i untuosa', right: 'Incorporar gotes de cítric o vinagre' },
                { id: 'eq2', left: 'Brou clar però poc saborós', right: 'Combinar sal amb font d’umami (kombu/bolet)' },
                { id: 'eq3', left: 'Plat excessivament picant o àcid', right: 'Suavitzar amb làctic o oli emulsionat' },
                { id: 'eq4', left: 'Verdura amarga de bràssica', right: 'Sal + toc dolç de caramel·lització' }
              ],
              explanation:
                'Ajustar els quatre eixos al passe transforma una recepta correcta en un plat memorable.'
            }
          ]
        }
      ]
    },
    {
      id: 'cuina-u4',
      number: 4,
      title: 'Panificació, cristal·lització i enginyeria de menús',
      objective: 'Controlar la reologia del gluten, el temperat del cacau, la crioconcentració i el disseny gastronòmic.',
      lessons: [
        {
          id: 'cuina-u4-l1',
          number: '4.1',
          title: 'Física del gluten, hidratació i massa mare',
          durationMinutes: 7,
          xpReward: 35,
          brief: {
            summary:
              'La farina de blat conté dues proteïnes insolubles: gliadina (aporta extensibilitat) i glutenina (aporta elasticitat). En hidratar-les i pastar-les formen la xarxa viscoelàstica del gluten, capaç d’atrapar el CO2 produït pels llevats i els bacteris làctics de la massa mare.',
            keyConcepts: [
              {
                term: 'Autòlisi (30–60 min)',
                definition: 'Reposar farina i aigua abans d’afegir sal o llevat permet que les proteases suavitzin lleugerament la massa i s’hidrati el gluten sense esforç mecànic.'
              },
              {
                term: 'Percentatge forner',
                definition: 'Tots els ingredients s’expressen respecte al pes total de farina (= 100%). Exemple: 75% hidratació = 750 g d’aigua per 1 kg de farina.'
              }
            ],
            formulaOrExample: {
              label: 'Fórmula de pa rústic d’alta hidratació',
              content: 'Farina 100% · Aigua 75% · Massa mare 20% · Sal 2%',
              isCode: false
            },
            commonPitfall: 'Afegir la sal directament sobre el llevat fresc o pastar en excés fins a trencar la xarxa oxida els carotenoides i deixa una molla seca i pàl·lida.'
          },
          exercises: [
            {
              id: 'cuina-u4-l1-e1',
              type: 'multiple-choice',
              prompt: 'Quines dues proteïnes del blat s’enllacen en hidratar-se per formar la xarxa viscoelàstica del gluten?',
              options: [
                'Gliadina (extensibilitat) i glutenina (elasticitat/tenacitat)',
                'Caseïna i lactoalbúmina',
                'Actina i miosina',
                'Amilosa i pectina'
              ],
              correctIndex: 0,
              explanation:
                'Un bon pa necessita equilibri entre extensibilitat (per créixer sense esquerdar-se) i elasticitat (per retenir la forma i el gas).'
            },
            {
              id: 'cuina-u4-l1-e2',
              type: 'fill-blank',
              prompt: 'Calcula l’aigua necessària seguint el percentatge forner.',
              before: 'Si prepares una massa amb 800 g de farina al 75% d’hidratació, necessitaràs exactament ',
              after: ' g d’aigua.',
              choices: ['600', '750', '650', '800'],
              correctChoice: '600',
              explanation:
                '800 g × 0,75 = 600 g d’aigua. El percentatge forner facilita escalar qualsevol massa instantàniament.'
            },
            {
              id: 'cuina-u4-l1-e3',
              type: 'multiple-choice',
              prompt: 'Per què introduïm vapor dins del forn durant els primers 15 minuts de coure un pa artesà?',
              options: [
                'Per mantenir humida i elàstica la superfície durant l’expansió inicial (oven spring), evitant que la crosta s’endureixi massa aviat i obtenint una crosta fina i brillant.',
                'Perquè el pa quedi tou com un brioix sense crosta.',
                'Per impedir la reacció de Maillard al final de la cocció.',
                'Per matar els llevats més lentament.'
              ],
              correctIndex: 0,
              explanation:
                'El vapor condensa sobre la massa freda, retarda la formació de la crosta i facilita la gelatinizació brillant del midó superficial.'
            },
            {
              id: 'cuina-u4-l1-e4',
              type: 'matching',
              prompt: 'Associa cada tècnica de forneria amb el seu objectiu físic o bioquímic.',
              pairs: [
                { id: 'bk1', left: 'Autòlisi inicial', right: 'Hidratació passiva de proteïnes sense oxidar aromes' },
                { id: 'bk2', left: 'Plegats (stretch & fold)', right: 'Alineació progressiva de la xarxa de gluten' },
                { id: 'bk3', left: 'Fermentació en fred (4 °C)', right: 'Producció d’àcids orgànics complexos i frescor' },
                { id: 'bk4', left: 'Greix/Llet al brioix', right: 'Escurça cadenes de gluten per aconseguir molla tendra' }
              ],
              explanation:
                'Combinar temps, temperatura i hidratació substitueix el pastat industrial agressiu.'
            }
          ]
        },
        {
          id: 'cuina-u4-l2',
          number: '4.2',
          title: 'Cristal·lització de sucres i temperat del cacau',
          durationMinutes: 7,
          xpReward: 35,
          brief: {
            summary:
              'En pastisseria, la textura d’un almívar o una xocolata depèn del control cristal·lí. En almívars, controlar el punt de concentració (105–170 °C) i evitar la recristal·lització amb àcids o glucosa determina si obtenim un fondant o un caramel vitri. En xocolata, el temperat selecciona els cristalls beta-V de la mantega de cacau.',
            keyConcepts: [
              {
                term: 'Cristalls Form V (Beta)',
                definition: 'Són els únics cristalls densos i estables a temperatura ambient (~34 °C de fusió), donant brillantor i so net en trencar-se.'
              },
              {
                term: 'Agents anticristal·litzants (interferència)',
                definition: 'La glucosa líquida, sucre invertit o unes gotes de llimona impedeixen que la sacarosa formi cristalls grossos i sorrencs.'
              }
            ],
            formulaOrExample: {
              label: 'Corba de temperat per a xocolata negra (70%)',
              content: '45–50 °C (fusió total) → 27–28 °C (formació de nuclis IV/V) → 31–32 °C (fusió de IV, només queda V)',
              isCode: false
            },
            commonPitfall: 'Deixar caure una gota d’aigua dins d’un bol de xocolata fosa provoca el bloqueig immediat ("seizing"): la humitat enganxa les partícules de sucre i cacau formant una pasta espessa.'
          },
          exercises: [
            {
              id: 'cuina-u4-l2-e1',
              type: 'multiple-choice',
              prompt: 'Quin problema apareix en una tauleta o bombó de xocolata que s’ha fos i s’ha deixat refredar directament sense temperar?',
              options: [
                'Cristal·litza en formes inestables (I–IV), quedant tova, mat i amb taques blanquinoses superficials ("fat bloom").',
                'Es torna més brillant i cruixent que la temperada.',
                'La mantega de cacau s’evapora de la superfície.',
                'No es desfà a la boca fins als 60 °C.'
              ],
              correctIndex: 0,
              explanation:
                'Sense temperat, els cristalls grossos i desordenats migren a la superfície formant una capa blanquinosa de greix.'
            },
            {
              id: 'cuina-u4-l2-e2',
              type: 'fill-blank',
              prompt: 'Completa la temperatura de treball final per a la xocolata negra ben temperada.',
              before: 'Després de baixar a 27–28 °C per nuclear cristalls estables, remuntem suaument la xocolata negra fins a ',
              after: ' °C per banyar bombons.',
              choices: ['31–32', '48–50', '18–20', '65–70'],
              correctChoice: '31–32',
              explanation:
                'A 31–32 °C els cristalls inestables IV es fonen mentre els cristalls V sobreviuen com a llavors de cristal·lització perfecta.'
            },
            {
              id: 'cuina-u4-l2-e3',
              type: 'multiple-choice',
              prompt: 'Per què afegim una petita part de xarop de glucosa o suc de llimona quan fem un caramel de sacarosa?',
              options: [
                'Per interferir en la xarxa cristal·lina de la sacarosa i evitar que es torni sorrenca o s’empedreï abans d’hora.',
                'Per abaixar la temperatura de caramel·lització a 60 °C.',
                'Per eliminar la dolçor del caramel.',
                'Per fer que el caramel absorbeixi oli.'
              ],
              correctIndex: 0,
              explanation:
                'Les molècules diferents de glucosa/fructosa bloquegen l’encaix regular dels cristalls de sacarosa.'
            },
            {
              id: 'cuina-u4-l2-e4',
              type: 'token-builder',
              prompt: 'Ordena les tres fases del temperat clàssic d’una xocolata negra.',
              instruction: 'Col·loca els passos en ordre.',
              tokens: [
                'Fondre tots els cristalls a 48 °C',
                'Refredar amb agitació fins a 27 °C',
                'Reescalfar suaument a 31,5 °C',
                'Emotllar i refredar a 16–18 °C'
              ],
              correctSequence: [
                'Fondre tots els cristalls a 48 °C',
                'Refredar amb agitació fins a 27 °C',
                'Reescalfar suaument a 31,5 °C',
                'Emotllar i refredar a 16–18 °C'
              ],
              separator: ' → ',
              explanation:
                'La temperatura i l’agitació contínua distribueixen microcristalls beta-V uniformes.'
            }
          ]
        },
        {
          id: 'cuina-u4-l3',
          number: '4.3',
          title: 'Alta pressió, crioconcentració i clarificació avançada',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'Per concentrar sabors delicats (suc de fruites vermelles, herbes, brous florals) sense coure’ls ni perdre volàtils pel vapor, la gastronomia avançada fa servir la crioconcentració (congelar i descongelar lentament per gravetat) i la clarificació per congelació d’agar-agar (gel-filtració). En paral·lel, l’olla de pressió eleva l’ebullició a ~120 °C i habilita reaccions de Maillard en medi aquós.',
            keyConcepts: [
              {
                term: 'Clarificació per congelació d’agar',
                definition: 'En congelar un suc gelificat amb agar (0,5%) i deixar-lo descongelar sobre un colador, la xarxa d’agar reté tots els sòlids tèrbols i deixa caure un líquid cristal·lí.'
              },
              {
                term: 'Olla de pressió (~1 bar extra)',
                definition: 'En apujar el punt d’ebullició a 121 °C, triplica la velocitat d’hidròlisi del col·lagen i caramel·litza brous sense evaporar líquid.'
              }
            ],
            formulaOrExample: {
              label: 'Relació pressió-temperatura',
              content: '1 atm (nivell mar) → Aigua bull a 100 °C · 2 atm (olla pressió) → Aigua bull a 121 °C',
              isCode: false
            },
            commonPitfall: 'Despresuritzar bruscament una olla de pressió plena de brou calent provoca una ebullició explosiva interna que enterboleix el brou.'
          },
          exercises: [
            {
              id: 'cuina-u4-l3-e1',
              type: 'multiple-choice',
              prompt: 'Com funciona la clarificació per congelació amb agar-agar (freeze-thaw clarification)?',
              options: [
                'Els cristalls de gel trenquen la matriu d’agar en una malla porosa; en descongelar a la nevera, els sòlids queden atrapats a l’agar i degota un consomé o suc totalment transparent.',
                'L’agar bull els sòlids fins a evaporar-los.',
                'El gel transforma la fibra vegetal en alcohol.',
                'Centrifuga el suc a 10.000 rpm dins del congelador.'
              ],
              correctIndex: 0,
              explanation:
                'És una tècnica passiva extraordinària que clarifica brous i sucs sense escalfar-los una segona vegada ni perdre aromes volàtils.'
            },
            {
              id: 'cuina-u4-l3-e2',
              type: 'fill-blank',
              prompt: 'Indica la temperatura aproximada que assoleix l’aigua dins d’una olla de pressió domèstica estàndard.',
              before: 'Gràcies a l’augment de pressió interna (~1 bar sobre l’atmosfèrica), l’aigua líquida pot assolir uns ',
              after: ' °C sense vaporitzar-se.',
              choices: ['120', '100', '160', '85'],
              correctChoice: '120',
              explanation:
                'Els 120 °C acceleren exponencialment l’estovament de llegums i col·lagen i fins i tot permeten caramel·litzar cremes de pastanaga en bossa o pot.'
            },
            {
              id: 'cuina-u4-l3-e3',
              type: 'multiple-choice',
              prompt: 'Què s’aconsegueix amb la crioconcentració d’un suc de maduixa o d’un brou d’herbes?',
              options: [
                'Les primeres gotes que fonen arrosseguen tots els sucres i aromes dissolts, deixant el gel d’aigua pura enrere i concentrant el gust en fred sense cocció.',
                'S’elimina tot el sucre de la maduixa.',
                'Es cou la fruita com una melmelada tradicional.',
                'S’hi afegeix aigua per fer-lo més lleuger.'
              ],
              correctIndex: 0,
              explanation:
                'Els soluts baixen el punt de fusió: durant la descongelació lenta es recull l’extracte concentrat fresc primer i es descarta el gel residual insípid.'
            },
            {
              id: 'cuina-u4-l3-e4',
              type: 'matching',
              prompt: 'Relaciona cada tècnica d’alta precisió amb el seu avantatge sensorial clau.',
              pairs: [
                { id: 'av1', left: 'Crioconcentració', right: 'Concentra gust mantenint el perfil fresc de fruita crua' },
                { id: 'av2', left: 'Olla de pressió', right: 'Aconsegueix notes torrades dins un medi humit a 120 °C' },
                { id: 'av3', left: 'Gel-filtració d’agar', right: 'Transparència cristal·lina sense balsa d’ou' },
                { id: 'av4', left: 'Sifó d’N2O', right: 'Escumes lleugeres i airejades en calent o fred' }
              ],
              explanation:
                'Totes quatre tècniques es basen en canvis d’estat físics sense química sintètica.'
            }
          ]
        },
        {
          id: 'cuina-u4-l4',
          number: '4.4',
          title: 'Enginyeria del plat i disseny d’un menú degustació',
          durationMinutes: 6,
          xpReward: 40,
          brief: {
            summary:
              'Dissenyar un plat o un menú sencer requereix orquestrar contrastos de textura (cruixent, cremós, fibrós), temperatura (calent/tebi/fred), densitat calòrica i corba d’intensitat aromàtica. Un bon menú progressa de perfils nets i àcids cap a notes grasses i torrades, tancant amb frescor abans del dolç final.',
            keyConcepts: [
              {
                term: 'Fatiga sensorial (adaptació)',
                definition: 'Després de 3–4 cullerades d’un gust uniforme i molt ric, el cervell perd sensibilitat. Els contrastos de textura i acidesa reinicien l’atenció.'
              },
              {
                term: 'Mise en place i cronometria de passe',
                definition: 'Un plat professional separa components preparables amb antelació (fons, olis, cruixents) de coccions d’últim minut.'
              }
            ],
            formulaOrExample: {
              label: 'Arquitectura d’un plat complet',
              content: 'Element proteic/vegetal principal + Salsa emulsionada/reduïda + Garnició àcida/fresca + Element cruixent',
              isCode: false
            },
            commonPitfall: 'Acumular tres elaboracions grasses i suaus en un mateix plat o en plats consecutius satura el paladar a meitat de servei.'
          },
          exercises: [
            {
              id: 'cuina-u4-l4-e1',
              type: 'multiple-choice',
              prompt: 'Tens unes galtes de vedella bressades al vi negre amb puré de patata Robuchon (molta mantega). Quin element complementari millorarà més el plat?',
              options: [
                'Uns envinagrats ràpids d’escalunya o gremolata cítrica amb pa torrat cruixent per aportar acidesa i textura contrastada.',
                'Una salsa de formatge blau amb nata espessa.',
                'Un segon puré de moniato dolç sense textura.',
                'Servir-ho tot fred de la nevera.'
              ],
              correctIndex: 0,
              explanation:
                'Davant d’una carn melosa i un puré gras, el contrapunt àcid i cruixent evita la monotonia sensorial.'
            },
            {
              id: 'cuina-u4-l4-e2',
              type: 'token-builder',
              prompt: 'Ordena l’arc d’intensitat d’un menú degustació equilibrat de 5 passis.',
              instruction: 'Col·loca els plats de l’inici al final.',
              tokens: [
                'Aperitiu cítric i marí lleuger',
                'Vegetal rostit amb emulsió d’herbes',
                'Peix amb fons clar i tocs iodats',
                'Carn amb reducció fosc i umami intens',
                'Pre-postre fresc abans del dolç torrat'
              ],
              correctSequence: [
                'Aperitiu cítric i marí lleuger',
                'Vegetal rostit amb emulsió d’herbes',
                'Peix amb fons clar i tocs iodats',
                'Carn amb reducció fosc i umami intens',
                'Pre-postre fresc abans del dolç torrat'
              ],
              separator: ' → ',
              explanation:
                'La progressió ascendent d’intensitat i el netejador de paladar final garanteixen que cada plat brilli.'
            },
            {
              id: 'cuina-u4-l4-e3',
              type: 'fill-blank',
              prompt: 'Identifica el fenomen pel qual un plat monòton perd atractiu després dels primers mossos.',
              before: 'La pèrdua progressiva de resposta gustativa davant d’un estímul repetitiu i homogeni s’anomena ',
              after: ' sensorial.',
              choices: ['fatiga', 'coagulació', 'osmosi', 'syneresis'],
              correctChoice: 'fatiga',
              explanation:
                'Contrastar temperatures, acidesa i textures prevé la fatiga sensorial.'
            },
            {
              id: 'cuina-u4-l4-e4',
              type: 'multiple-choice',
              prompt: 'En l’organització d’un servei (mise en place), quin criteri determina quins ingredients es preparen al moment i quins abans?',
              options: [
                'L’estabilitat tèrmica i estructural: els fons, confitats i masses guanyen amb repòs; els marcats de Maillard, emulsions càlides delicades i brots frescos es fan al passe.',
                'Preparar tots els fregits tres hores abans del servei.',
                'Coure el peix abans que els brous.',
                'Tallar les herbes aromàtiques el dia abans perquè s’oxidin.'
              ],
              correctIndex: 0,
              explanation:
                'La planificació científica maximitza qualitat al plat i serenor operativa.'
            }
          ]
        }
      ]
    }
  ]
};
