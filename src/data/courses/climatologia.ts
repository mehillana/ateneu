import { Course } from '../../types/curriculum';

export const climatologiaCourse: Course = {
  id: 'climatologia',
  code: 'GEO-240',
  title: 'Climatologia: Dinàmica Atmosfèrica, Oceans i Canvi Global',
  subtitle: 'Física radiativa, circulació acoblada, paleoclima i projeccions del segle XXI',
  department: 'Facultat de Ciències de la Terra',
  area: 'Ciència i Tècnica',
  ects: 9,
  level: 'Intermedi – Avançat · Grau',
  accentColor: '#0284C7',
  description:
    'Curs universitari rigorós sobre el sistema climàtic terrestre com a màquina termodinàmica acoblada. Estudia l’estructura vertical atmosfèrica, el balanç radiatiu (Stefan-Boltzmann, albedo i GEH), la circulació general i Coriolis, la circulació oceànica AMOC, el sistema de Köppen-Geiger, els fenòmens DANA, ENSO/NAO, la paleoclimatologia (testimonis de gel i Milankovitch) i els models climàtics i punts d’inflexió.',
  learningOutcomes: [
    'Analitzar l’estructura tèrmica vertical i el balanç radiatiu planetari mitjançant lleis físiques fonamentals.',
    'Explicar la dinàmica de Coriolis, les cèl·lules de circulació atmosfèrica, el Jet Stream i la circulació termohalina oceànica (AMOC).',
    'Diagnosticar climes amb Köppen-Geiger, interpretar fenòmens convectius mediterranis (DANA) i oscil·lacions (ENSO/NAO).',
    'Avaluar registres paleoclimàtics (isòtops δ18O, Milankovitch), models GCM, escenaris SSP de l’IPCC i punts d’inflexió.'
  ],
  bibliography: [
    'Barry, R. G., & Chorley, R. J. (2010). Atmosphere, Weather and Climate. Routledge.',
    'Hartmann, D. L. (2016). Global Physical Climatology. Elsevier.',
    'Ruddiman, W. F. (2014). Earth’s Climate: Past and Future. W. H. Freeman.',
    'IPCC (2023). Sixth Assessment Report (AR6): The Physical Science Basis.'
  ],
  glossary: [
    {
      term: 'Albedo planetària (α)',
      unitNumber: 1,
      definition: 'Fracció de radiació solar incident reflectida cap a l’espai. Mitjana terrestre actual ~0,30.',
      referenceFormula: 'α = Radiació reflectida / Radiació incident (0 ≤ α ≤ 1)'
    },
    {
      term: 'Efecte Coriolis',
      unitNumber: 2,
      definition: 'Desviació aparent causada per la rotació terrestre: cap a la dreta a l’HN i cap a l’esquerra a l’HS.',
      referenceFormula: 'f = 2 · Ω · sin(φ)'
    },
    {
      term: 'Circulació Termohalina (AMOC)',
      unitNumber: 2,
      definition: 'Cinta transportadora oceànica impulsada per gradients de temperatura i salinitat (densitat), que transporta calor tropical cap a l’Atlàntic Nord.',
      referenceFormula: 'Aigua freda + salina → major densitat → enfonsament profund a latituds subpolars'
    },
    {
      term: 'Clima Csa (Köppen)',
      unitNumber: 3,
      definition: 'Clima temperat amb estiu sec i càlid (mediterrani típic).',
      referenceFormula: 'C (temperat) · s (estiu sec) · a (estiu ≥ 22 °C)'
    },
    {
      term: 'Cicles de Milankovitch',
      unitNumber: 4,
      definition: 'Variacions periòdiques de l’òrbita terrestre (excentricitat ~100 ka, obliqüitat ~41 ka, precessió ~23 ka) que modulen les èpoques glacials.',
      referenceFormula: 'Escales de 20.000 a 100.000 anys'
    },
    {
      term: 'Escenaris SSP (IPCC AR6)',
      unitNumber: 4,
      definition: 'Trajectòries Socioeconòmiques Compartides (SSP1-1.9 a SSP5-8.5) que combinen evolució demogràfica/energètica amb forçament radiatiu a l’any 2100.',
      referenceFormula: 'SSP2-4.5 → +4,5 W/m² el 2100 | SSP5-8.5 → +8,5 W/m²'
    }
  ],
  units: [
    {
      id: 'clim-u1',
      number: 1,
      title: 'Balanç radiatiu i termodinàmica atmosfèrica',
      objective: 'Analitzar les capes verticals, la radiació d’ona curta/llarga i el transport energètic global.',
      lessons: [
        {
          id: 'clim-u1-l1',
          number: '1.1',
          title: 'Capes de l’atmosfera i estabilitat vertical',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'L’atmosfera s’estructura segons el gradient tèrmic vertical. A la troposfera (0–12 km) la temperatura baixa ~6,5 °C/km fins a la tropopausa. Si una parcel·la d’aire ascendent es manté més freda i densa que l’entorn, tenim estabilitat; si és més càlida i lleugera, hi ha convecció i tempestes (inestabilitat).',
            keyConcepts: [
              {
                term: 'Tropopausa i Estratosfera',
                definition: 'L’ozó estratosfèric absorbeix UV i inverteix el gradient tèrmic, actuant com a tapadora vertical dels núvols de tempesta.'
              },
              {
                term: 'Gradient adiabàtic sec vs. saturat',
                definition: 'L’aire sec es refreda a 9,8 °C/km en pujar; quan condensa vapor allibera calor latent i baixa només a ~5–6 °C/km.'
              }
            ],
            formulaOrExample: {
              label: 'Gradient tèrmic estàndard troposfèric',
              content: 'Γ ≈ -6,5 °C / km  (+15 °C a 0 m → -56 °C a la tropopausa)',
              isCode: false
            },
            commonPitfall: 'Confondre les inversions tèrmiques nocturnes a ras de terra (on la boira queda atrapada sota aire més càlid) amb inestabilitat.'
          },
          exercises: [
            {
              id: 'clim-u1-l1-e1',
              type: 'multiple-choice',
              prompt: 'Per què a l’estratosfera la temperatura augmenta amb l’altitud en lloc de disminuir?',
              options: [
                'Perquè la capa d’ozó (O3) absorbeix radiació ultraviolada solar i escalfa aquesta franja.',
                'Perquè la calor del sòl puja més amunt que a 5 km.',
                'Pel trànsit aeri comercial.',
                'Pel vapor d’aigua estratosfèric.'
              ],
              correctIndex: 0,
              explanation:
                'L’absorció d’UV genera la inversió tèrmica estratosfèrica.'
            },
            {
              id: 'clim-u1-l1-e2',
              type: 'fill-blank',
              prompt: 'Aplica el gradient tèrmic mitjà troposfèric (-6,5 °C/km).',
              before: 'Si a nivell del mar fa 20 °C, a una serralada a 2.000 metres d’altitud la temperatura aproximada serà de ',
              after: ' °C.',
              choices: ['7', '13,5', '0', '-6'],
              correctChoice: '7',
              explanation:
                '20 − (2 × 6,5) = 7 °C.'
            },
            {
              id: 'clim-u1-l1-e3',
              type: 'matching',
              prompt: 'Relaciona cada capa atmosfèrica amb el seu tret definitori.',
              pairs: [
                { id: 'at1', left: 'Troposfera', right: 'Conté ~80% de la massa i els fenòmens meteorològics' },
                { id: 'at2', left: 'Estratosfera', right: 'Allotja el màxim d’ozó i estabilitat vertical' },
                { id: 'at3', left: 'Mesosfera', right: 'Capa més freda (~-90 °C), desintegració de meteors' },
                { id: 'at4', left: 'Termosfera', right: 'Ionització solar extrema i aurores polars' }
              ],
              explanation:
                'Cada pausa marca un canvi de signe en l’evolució de la temperatura.'
            },
            {
              id: 'clim-u1-l1-e4',
              type: 'multiple-choice',
              prompt: 'Per què la tropopausa és molt més alta a l’equador (~17 km) que als pols (~8 km)?',
              options: [
                'Per la major energia solar, l’aire equatorial s’expandeix i la convecció puja molt més amunt.',
                'Per la gravetat polar.',
                'Per l’ozó polar.',
                'Per l’albedo oceànica.'
              ],
              correctIndex: 0,
              explanation:
                'L’aire càlid té major volum específic i impuls convectiu.'
            }
          ]
        },
        {
          id: 'clim-u1-l2',
          number: '1.2',
          title: 'Albedo planetària i efecte hivernacle natural',
          durationMinutes: 7,
          xpReward: 30,
          brief: {
            summary:
              'La Terra rep ~340 W/m² de radiació solar mitjana (1361/4). Un 30% es reflecteix (α = 0,30); la resta escalfa el planeta, que emet infraroig tèrmic. Sense gasos d’efecte hivernacle naturals (H2O, CO2, CH4), la temperatura d’equilibri seria de -18 °C en comptes de +15 °C.',
            keyConcepts: [
              {
                term: 'Retroalimentació gel-albedo',
                definition: 'Fondre neu/gel (α ≈ 0,80) exposa oceà fosc (α ≈ 0,06), amplificant l’absorció de calor.'
              },
              {
                term: 'Vapor d’aigua com a feedback',
                definition: 'El CO2 actua com a termòstat inicial; en escalfar l’aire, augmenta el vapor d’aigua, que amplifica l’escalfament al voltant del doble.'
              }
            ],
            formulaOrExample: {
              label: 'Balanç d’equilibri',
              content: 'T_equilibri sense atmosfera ≈ -18 °C | T_superfície amb GEH naturals ≈ +15 °C (+33 °C)',
              isCode: false
            },
            commonPitfall: 'Creure que l’efecte hivernacle és un fenomen només artificial: sense el natural, la Terra seria una bola de gel a -18 °C.'
          },
          exercises: [
            {
              id: 'clim-u1-l2-e1',
              type: 'interactive-lab',
              labType: 'albedo-climate',
              prompt: 'Simulador del Balanç Radiatiu: calibra l’albedo planetària (α) i el forçament per gasos d’efecte hivernacle per reproduir el clima actual de la Terra (+15 °C).',
              instruction: 'Ajusta els lliscadors i observa el canvi tèrmic.',
              targetDescription: 'Objectiu: Temperatura mitjana global entre +14,0 °C i +16,0 °C.',
              explanation:
                'Amb α ≈ 0,30 i +33 °C d’efecte hivernacle natural s’assoleix l’equilibri actual.'
            },
            {
              id: 'clim-u1-l2-e2',
              type: 'multiple-choice',
              prompt: 'Quina d’aquestes superfícies té l’albedo més ALTA?',
              options: [
                'Neu fresca neta (0,80–0,90)',
                'Oceà obert amb sol alt (0,06)',
                'Bosc dens de coníferes (0,10–0,15)',
                'Asfalt urbà fosc (0,05–0,10)'
              ],
              correctIndex: 0,
              explanation:
                'La neu fresca reflecteix fins al 90% de la llum solar.'
            },
            {
              id: 'clim-u1-l2-e3',
              type: 'fill-blank',
              prompt: 'Identifica el tipus de radiació que emet la Terra cap a l’espai.',
              before: 'El Sol emet radiació d’ona curta, mentre que la Terra emet radiació d’ona llarga en la banda de l’',
              after: '.',
              choices: ['infraroig tèrmic', 'raigs gamma', 'ultravioleta extrem', 'microones de ràdio'],
              correctChoice: 'infraroig tèrmic',
              explanation:
                'Els gasos hivernacle són transparents al visible però opacs a diverses bandes de l’infraroig.'
            },
            {
              id: 'clim-u1-l2-e4',
              type: 'multiple-choice',
              prompt: 'Com funciona la retroalimentació positiva gel-albedo?',
              options: [
                'L’escalfament fon gel brillant → exposa oceà/sòl fosc → s’absorbeix més radiació solar → accelera l’escalfament.',
                'Com més gel es fon, més es refreda el planeta.',
                'La neu fosa reflecteix el doble.',
                'L’oceà congela els GEH.'
              ],
              correctIndex: 0,
              explanation:
                'Explica l’amplificació àrtica observada actualment.'
            }
          ]
        },
        {
          id: 'clim-u1-l3',
          number: '1.3',
          title: 'Balanç energètic latitudinal i transport de calor',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'Entre 35° N i 35° S la Terra rep més energia solar de la que emet; per sobre dels 35°, en perd més de la que rep. L’atmosfera (~65%) i els oceans (~35%) transporten aquest excés de calor cap als pols.',
            keyConcepts: [
              {
                term: 'Causa de les estacions',
                definition: 'És la inclinació axial de 23,5° (obliqüitat), no pas la distància al Sol.'
              },
              {
                term: 'Calor sensible i latent',
                definition: 'Gran part de l’energia viatja cap als pols en forma de vapor d’aigua (calor latent) que s’allibera en condensar.'
              }
            ],
            formulaOrExample: {
              label: 'Equilibri zonal',
              content: '< 35°: Superàvit radiatiu → Transport cap als pols → > 35°: Dèficit radiatiu',
              isCode: false
            },
            commonPitfall: 'Pensar que l’estiu boreal es deu al fet que la Terra passa més a prop del Sol al juliol (és just al revés: l’afeli cau al juliol!).'
          },
          exercises: [
            {
              id: 'clim-u1-l3-e1',
              type: 'multiple-choice',
              prompt: 'Quina és la causa astronòmica de les quatre estacions?',
              options: [
                'La inclinació de 23,5° de l’eix terrestre, que varia l’angle d’incidència solar i les hores de llum.',
                'La distància al Sol al juliol vs. gener.',
                'L’albedo lunar.',
                'Variacions de la massa d’aire.'
              ],
              correctIndex: 0,
              explanation:
                'Quan el pol nord s’inclina cap al Sol, l’hemisferi nord rep raigs més perpendiculars i dies més llargs.'
            },
            {
              id: 'clim-u1-l3-e2',
              type: 'fill-blank',
              prompt: 'Completa els dos fluids que compensen el dèficit tèrmic polar.',
              before: 'El desequilibri radiatiu entre l’equador i els pols es compensa mitjançant el transport de calor per l’atmosfera i els ',
              after: '.',
              choices: ['oceans', 'glaciars continentals', 'moviments tectònics', 'camps magnètics'],
              correctChoice: 'oceans',
              explanation:
                'Els oceans tenen una capacitat calorífica immensa.'
            },
            {
              id: 'clim-u1-l3-e3',
              type: 'multiple-choice',
              prompt: 'Cap a quina latitud passa el balanç radiatiu anual de superàvit a dèficit?',
              options: ['35°–38° N i S', '0° exacte', '66,5°', '90°'],
              correctIndex: 0,
              explanation:
                'D’aquí cap als pols el flux net cap a l’espai supera l’entrada solar.'
            },
            {
              id: 'clim-u1-l3-e4',
              type: 'token-builder',
              prompt: 'Ordena la cadena física que genera el vent planetari.',
              instruction: 'Col·loca els processos en ordre.',
              tokens: [
                'Escalfament solar desigual per latitud',
                'Diferències de densitat i pressió',
                'Gradient horitzontal de pressió',
                'Desplaçament d’aire (vent)'
              ],
              correctSequence: [
                'Escalfament solar desigual per latitud',
                'Diferències de densitat i pressió',
                'Gradient horitzontal de pressió',
                'Desplaçament d’aire (vent)'
              ],
              separator: ' → ',
              explanation:
                'L’atmosfera transforma energia radiativa en energia cinètica.'
            }
          ]
        },
        {
          id: 'clim-u1-l4',
          number: '1.4',
          title: 'Aerosols atmosfèrics, núvols baixos vs. alts i forçament radiatiu',
          durationMinutes: 7,
          xpReward: 35,
          brief: {
            summary:
              'Els núvols i els aerosols tenen un paper dual fascinant. Els núvols baixos i espessos (estratocúmuls) reflecteixen molta llum solar i tendeixen a refredar; els núvols alts i fins (cirrus) deixen passar força sol però atrapen molta radiació infraroja, produint un efecte net d’escalfament. Els aerosols de sulfat volcànics o industrials refreden temporalment el clima.',
            keyConcepts: [
              {
                term: 'Forçament radiatiu (W/m²)',
                definition: 'Desequilibri net a la tropopausa: positiu (+W/m²) escalfa (CO2, CH4); negatiu (-W/m²) refreda (aerosols de sulfat).'
              },
              {
                term: 'Efecte Twomey (aerosols-núvols)',
                definition: 'Més aerosols creen més gotetes petites dins d’un núvol, augmentant-ne l’albedo i fent-lo més blanc.'
              }
            ],
            formulaOrExample: {
              label: 'Erupció volcànica estratosfèrica (ex. Pinatubo 1991)',
              content: 'SO2 a l’estratosfera → aerosols de sulfat → albedo ↑ → refredament global ~ -0,5 °C durant 1–2 anys',
              isCode: false
            },
            commonPitfall: 'Assumir que tots els aerosols escalfen com els gasos hivernacle: la majoria d’aerosols (sulfats) tenen un forçament negatiu (refreden i emmascaren part de l’escalfament actual).'
          },
          exercises: [
            {
              id: 'clim-u1-l4-e1',
              type: 'multiple-choice',
              prompt: 'Quin efecte radiatiu net tendeixen a tenir els núvols baixos i densos (com els estratocúmuls sobre els oceans) respecte als cirrus alts?',
              options: [
                'Els núvols baixos refreden en net (dominen la reflexió solar / albedo), mentre que els cirrus alts i gelats escalfen en net (atrapen molt infraroig fred).',
                'Els núvols baixos sempre escalfen i els cirrus sempre refreden.',
                'Cap núvol no té relació amb el balanç radiatiu.',
                'Tots els núvols bloquegen el 100% del CO2.'
              ],
              correctIndex: 0,
              explanation:
                'Com que els cirrus són molt freds (~ -40 °C), emeten poca radiació cap a l’espai i reforcen l’efecte hivernacle.'
            },
            {
              id: 'clim-u1-l4-e2',
              type: 'fill-blank',
              prompt: 'Completa el compost injectat a l’estratosfera per grans erupcions volcàniques que genera un refredament temporal.',
              before: 'El diòxid de sofre (SO2) volcànic forma gotícules d’',
              after: ' de sulfat que reflecteixen la llum solar durant 1 o 2 anys.',
              choices: ['aerosols', 'ozó', 'metà', 'argó'],
              correctChoice: 'aerosols',
              explanation:
                'L’erupció del Tambora (1815) o del Pinatubo (1991) van baixar mesuradament la temperatura planetària.'
            },
            {
              id: 'clim-u1-l4-e3',
              type: 'multiple-choice',
              prompt: 'Quin és el signe del Forçament Radiatiu total atribuït als aerosols antropogènics (sulfats industrials) segons l’IPCC?',
              options: [
                'Negatiu (efecte de refredament que emmascara parcialment l’escalfament causat pels GEH).',
                'Positiu (+5 W/m²).',
                'Exactament zero.',
                'Només actuen de nit.'
              ],
              correctIndex: 0,
              explanation:
                'Reduir la contaminació atmosfèrica per sulfats millora la salut humana, però desemmascara l’escalfament latent si no es redueix el CO2 alhora.'
            },
            {
              id: 'clim-u1-l4-e4',
              type: 'matching',
              prompt: 'Associa cada agent climàtic amb el seu signe de forçament radiatiu net.',
              pairs: [
                { id: 'rf1', left: 'CO2 i CH4 (Gasos hivernacle)', right: 'Positiu (Escalfament)' },
                { id: 'rf2', left: 'Aerosols de sulfat', right: 'Negatiu (Refredament)' },
                { id: 'rf3', left: 'Sutge (Black carbon) sobre neu', right: 'Positiu (Abaixa l’albedo de la neu)' },
                { id: 'rf4', left: 'Núvols estratocúmuls marins', right: 'Negatiu (Reflexió solar forta)' }
              ],
              explanation:
                'El balanç net d’avui és clarament positiu pel pes dels gasos d’efecte hivernacle de llarga vida.'
            }
          ]
        }
      ]
    },
    {
      id: 'clim-u2',
      number: 2,
      title: 'Circulació atmosfèrica, fronts i oceans',
      objective: 'Explicar Coriolis, les cèl·lules de Hadley/Ferrel, fronts, efecte Foehn i la cinta oceànica AMOC.',
      lessons: [
        {
          id: 'clim-u2-l1',
          number: '2.1',
          title: 'Força de Coriolis i cèl·lules de Hadley/Ferrel',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'La rotació terrestre genera la desviació de Coriolis (dreta a l’HN, esquerra a l’HS), fragmentant la circulació en tres cèl·lules per hemisferi: Hadley (0°–30°), Ferrel (30°–60°) i Polar (60°–90°).',
            keyConcepts: [
              {
                term: 'ZCIT i deserts subtropicals',
                definition: 'Ascens humit a 0° (selves); descens sec a 30° (anticiclons i grans deserts).'
              },
              {
                term: 'Alisis i oests',
                definition: 'Alisis cap a l’equador (0–30°); oests dominants a latituds mitjanes (30–60°).'
              }
            ],
            formulaOrExample: {
              label: 'Sentit de gir a l’HN',
              content: 'Borrasca (B): antihorari convergent · Anticicló (A): horari divergent',
              isCode: false
            },
            commonPitfall: 'Creure que Coriolis gira l’aigua d’un desaigüe domèstic: només actua significativament a grans escales espacials i temporals (vents i corrents marins).'
          },
          exercises: [
            {
              id: 'clim-u2-l1-e1',
              type: 'multiple-choice',
              prompt: 'Per què els grans deserts càlids del planeta s’alineen cap als 25°–30° de latitud?',
              options: [
                'Per la subsidència (descens d’aire sec) de la cèl·lula de Hadley, que s’escalfa per compressió i inhibeix la formació de núvols.',
                'Perquè a 30° no arriba el vent.',
                'Per la força de Coriolis nul·la.',
                'Per l’elevació continental.'
              ],
              correctIndex: 0,
              explanation:
                'Aire descendent = augment de pressió i evaporació de núvols.'
            },
            {
              id: 'clim-u2-l1-e2',
              type: 'fill-blank',
              prompt: 'Determina la direcció de desviació de Coriolis a l’hemisferi nord.',
              before: 'A l’hemisferi nord, l’efecte Coriolis desvia qualsevol corrent cap a la seva ',
              after: '.',
              choices: ['dreta', 'esquerra', 'vertical ascendent', 'direcció nord'],
              correctChoice: 'dreta',
              explanation:
                'Genera circulació antihorària entorn de les baixes pressions.'
            },
            {
              id: 'clim-u2-l1-e3',
              type: 'matching',
              prompt: 'Relaciona cada franja de latitud amb la seva cèl·lula i règim de vents.',
              pairs: [
                { id: 'ce1', left: '0° – 30° (Hadley)', right: 'Vents alisis' },
                { id: 'ce2', left: '30° – 60° (Ferrel)', right: 'Vents dominants de l’oest (westerlies)' },
                { id: 'ce3', left: '60° – 90° (Polar)', right: 'Vents polars de l’est' },
                { id: 'ce4', left: '0° (ZCIT)', right: 'Convergència i pluges equatorials intenses' }
              ],
              explanation:
                'Explica el patró bàsic de vents al planeta.'
            },
            {
              id: 'clim-u2-l1-e4',
              type: 'multiple-choice',
              prompt: 'Quin valor té l’acceleració de Coriolis sobre l’equador (φ = 0°)?',
              options: [
                'Zero (sin(0°) = 0), motiu pel qual no neixen ciclons tropicals sobre la línia equatorial.',
                'El màxim del planeta.',
                'Igual que a 45°.',
                'Negatiu.'
              ],
              correctIndex: 0,
              explanation:
                'Cal allunyar-se almenys ~5° de l’equador per iniciar la rotació ciclònica.'
            }
          ]
        },
        {
          id: 'clim-u2-l2',
          number: '2.2',
          title: 'Masses d’aire, fronts, isobares i Jet Stream',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'A les latituds temperades, el xoc d’aire polar i tropical forma el Front Polar i les borrasques extratropicals guiades pel Corrent en Jet (Jet Stream) a ~9–12 km d’altitud.',
            keyConcepts: [
              {
                term: 'Isobares juntes = Vent fort',
                definition: 'Un gradient de pressió pronunciat en poca distància accelera el vent geostòfic.'
              },
              {
                term: 'Front fred vs. Front càlid',
                definition: 'Front fred: ascens ràpid i xàfecs intensos; front càlid: rampa suau i pluges extenses.'
              }
            ],
            formulaOrExample: {
              label: 'Pressió estàndard',
              content: '1013,25 hPa | < 1005 hPa (Borrasca) · > 1020 hPa (Anticicló)',
              isCode: false
            },
            commonPitfall: 'Creure que un Jet Stream molt ondulat (ones de Rossby grans) només porta fred: les crestes porten onades de calor persistents i bloquejos anticiclònics.'
          },
          exercises: [
            {
              id: 'clim-u2-l2-e1',
              type: 'multiple-choice',
              prompt: 'En un mapa sinòptic d’isobares, on bufarà el vent amb més intensitat?',
              options: [
                'Allà on les isobares estiguin molt juntes entre si (gradient bàric elevat).',
                'Al centre d’un anticicló amb isobares molt separades.',
                'Sempre a la isobara de 1013 hPa.',
                'Només sobre els 1035 hPa.'
              ],
              correctIndex: 0,
              explanation:
                'Major diferència d’hPa per quilòmetre = vent més fort.'
            },
            {
              id: 'clim-u2-l2-e2',
              type: 'multiple-choice',
              prompt: 'Quina meteorologia acompanya habitualment un front fred actiu?',
              options: [
                'Ascens brusc d’aire càlid, cumulonimbus, ruixats intensos i baixada tèrmica posterior.',
                'Boires de radiació sense vent durant quatre dies.',
                'Plugims suaus continus seguits de calor.',
                'Inversió tèrmica seca.'
              ],
              correctIndex: 0,
              explanation:
                'L’aire fred entra en falca densa per sota.'
            },
            {
              id: 'clim-u2-l2-e3',
              type: 'fill-blank',
              prompt: 'Indica la unitat estàndard actual de pressió atmosfèrica.',
              before: 'La pressió mitjana a nivell del mar és de 1013,25 ',
              after: ' (equivalents a mil·libars).',
              choices: ['hPa', 'W/m²', 'ppm', 'mm/h'],
              correctChoice: 'hPa',
              explanation:
                '1 hectopascal = 1 mil·libar.'
            },
            {
              id: 'clim-u2-l2-e4',
              type: 'matching',
              prompt: 'Associa cada concepte sinòptic amb la seva definició.',
              pairs: [
                { id: 'sn1', left: 'Anticicló (A)', right: 'Aire descendent, estabilitat i cel serè' },
                { id: 'sn2', left: 'Borrasca (B)', right: 'Aire ascendent, condensació i pluja' },
                { id: 'sn3', left: 'Front oclòs', right: 'El front fred ha atrapat el front càlid' },
                { id: 'sn4', left: 'Jet Stream', right: 'Corrent ràpid d’alçada que guia borrasques' }
              ],
              explanation:
                'La lectura conjunta de superfície (hPa) i alçada (500 hPa / Jet) permet predir el temps.'
            }
          ]
        },
        {
          id: 'clim-u2-l3',
          number: '2.3',
          title: 'Humitat, Clausius-Clapeyron i efecte Foehn',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'Per cada +1 °C, l’aire pot contenir ~7% més de vapor d’aigua (Clausius-Clapeyron). Quan l’aire s’enlaira i arriba al punt de rosada, condensa sobre aerosols formant núvols. En travessar una serralada, genera pluges a sobrevent i un vent sec i reescalfat a sotavent (efecte Foehn).',
            keyConcepts: [
              {
                term: 'Efecte Foehn (ombra pluviomètrica)',
                definition: 'L’aire es refreda a ~5–6 °C/km pujant (amb condensació) i s’escalfa a ~9,8 °C/km baixant ja sec.'
              },
              {
                term: 'Nuclis de condensació (CCN)',
                definition: 'Sals marines o partícules de pols indispensables per nuclear gotes de núvol.'
              }
            ],
            formulaOrExample: {
              label: 'Regla de Clausius-Clapeyron',
              content: '+1 °C d’escalfament ≈ +7% de capacitat màxima de vapor d’aigua',
              isCode: false
            },
            commonPitfall: 'Confondre humitat absoluta (grams/m³) amb humitat relativa (%): a l’hivern un 80% d’HR conté molta menys aigua real que un 50% a l’agost.'
          },
          exercises: [
            {
              id: 'clim-u2-l3-e1',
              type: 'multiple-choice',
              prompt: 'Segons Clausius-Clapeyron, què implica un planeta 2 °C més càlid pel que fa a episodis de pluja intensa?',
              options: [
                'L’atmosfera pot emmagatzemar ~14% més de vapor d’aigua, augmentant la intensitat potencial dels aiguats.',
                'La pluja desapareix completament.',
                'La humitat màxima baixa un 14%.',
                'Només plou als pols.'
              ],
              correctIndex: 0,
              explanation:
                'Més vapor disponible alimenta tempestes més energètiques.'
            },
            {
              id: 'clim-u2-l3-e2',
              type: 'fill-blank',
              prompt: 'Completa el nom de la temperatura de saturació (HR = 100%).',
              before: 'Quan refredem una massa d’aire fins que comença a condensar, s’ha assolit el ',
              after: '.',
              choices: ['punt de rosada', 'punt triple', 'gradient sec', 'forçament net'],
              correctChoice: 'punt de rosada',
              explanation:
                'És un indicador molt directe de xafogor i boira.'
            },
            {
              id: 'clim-u2-l3-e3',
              type: 'token-builder',
              prompt: 'Ordena les fases de l’efecte Foehn en travessar una muntanya.',
              instruction: 'Construeix la seqüència.',
              tokens: [
                'Ascens forçat a sobrevent',
                'Condensació i pluja orogràfica',
                'Superació de la carena amb aire més sec',
                'Descens a sotavent amb escalfament adiabàtic sec'
              ],
              correctSequence: [
                'Ascens forçat a sobrevent',
                'Condensació i pluja orogràfica',
                'Superació de la carena amb aire més sec',
                'Descens a sotavent amb escalfament adiabàtic sec'
              ],
              separator: ' → ',
              explanation:
                'Allibera calor latent en pujar i comprimeix aire sec en baixar.'
            },
            {
              id: 'clim-u2-l3-e4',
              type: 'multiple-choice',
              prompt: 'Per què el vapor d’aigua necessita partícules microscòpiques (aerosols) per formar núvols?',
              options: [
                'Actuen com a nuclis de condensació perquè les microgotes es formin sense sobresaturacions extremes.',
                'Perquè sense pols el vapor s’escapa a l’espai.',
                'Perquè l’aigua pura repel·leix el nitrogen.',
                'Només calen en núvols de neu.'
              ],
              correctIndex: 0,
              explanation:
                'Sense nuclis de condensació, la tensió superficial d’una goteta microscòpica en faria impossible la nucleació.'
            }
          ]
        },
        {
          id: 'clim-u2-l4',
          number: '2.4',
          title: 'Circulació oceànica: girs superficials i cinta AMOC',
          durationMinutes: 7,
          xpReward: 35,
          brief: {
            summary:
              'Els oceans emmagatzemen més del 90% de l’excés de calor del planeta. En superfície, els vents i Coriolis generen grans girs subtropicals (com el Corrent del Golf). En profunditat, la Circulació Termohalina (AMOC) és impulsada per diferències de densitat: l’aigua càlida i salada arriba a l’Atlàntic Nord, es refreda, es torna molt densa i s’enfonsa cap a les fosses abissals.',
            keyConcepts: [
              {
                term: 'Motor termohalí (Temperatura + Salinitat)',
                definition: 'L’aigua més freda i més salada és més densa; si entra molta aigua dolça per desglaç de Groenlàndia, baixa la salinitat i s’alenteix l’enfonsament.'
              },
              {
                term: 'Clima suau de l’Europa occidental',
                definition: 'Gràcies al transport de calor cap al nord del Corrent del Golf / AMOC, ciutats com Londres o Bergen són 5–10 °C més càlides que latituds equivalents del Canadà.'
              }
            ],
            formulaOrExample: {
              label: 'Cicle de l’AMOC',
              content: 'Aigua superficial càlida cap al N → Refredament subpolar + alta salinitat → Enfonsament (NADW) → Retorn profund cap al S',
              isCode: false
            },
            commonPitfall: 'Confondre l’alentiment de l’AMOC amb una nova era glacial immediata: un afebliment provoca refredament relatiu local a l’Atlàntic Nord i alteracions de monsons i nivell del mar, dins un planeta globalment més càlid.'
          },
          exercises: [
            {
              id: 'clim-u2-l4-e1',
              type: 'multiple-choice',
              prompt: 'Quins dos factors físics governen la densitat de l’aigua marina i impulsen la circulació termohalina profunda (AMOC)?',
              options: [
                'La temperatura (més freda = més densa) i la salinitat (més salada = més densa).',
                'Només la velocitat dels vents alisis.',
                'La pressió atmosfèrica de la tropopausa.',
                'L’atracció magnètica dels pols.'
              ],
              correctIndex: 0,
              explanation:
                'D’aquí ve el nom termo-halina (calor + sal).'
            },
            {
              id: 'clim-u2-l4-e2',
              type: 'fill-blank',
              prompt: 'Explica el mecanisme pel qual el desglaç accelerat de Groenlàndia pot frenar l’AMOC.',
              before: 'L’aportació massiva d’aigua dolça redueix la ',
              after: ' superficial de l’Atlàntic Nord, fent l’aigua menys densa i dificultant-ne l’enfonsament.',
              choices: ['salinitat', 'temperatura solar', 'albedo del fons', 'pressió baromètrica'],
              correctChoice: 'salinitat',
              explanation:
                'L’aigua dolça dilueix la sal superficial i manté la capa superior flotant.'
            },
            {
              id: 'clim-u2-l4-e3',
              type: 'multiple-choice',
              prompt: 'Per què l’Europa atlàntica gaudeix d’hiverns molt més suaus que el Labrador canadenc situat exactament a la mateixa latitud (~50°–55° N)?',
              options: [
                'Pel transport de calor oceànica cap al nord associat al Corrent del Golf / AMOC i els vents dominants de l’oest que passen sobre un oceà temperat.',
                'Perquè Europa està més a prop del Sol a l’hivern.',
                'Per absència d’efecte Coriolis.',
                'Per la presència dels Pirineus.'
              ],
              correctIndex: 0,
              explanation:
                'L’oceà allibera calor emmagatzemada cap als vents de l’oest que arriben a Europa.'
            },
            {
              id: 'clim-u2-l4-e4',
              type: 'matching',
              prompt: 'Relaciona cada fenomen oceànic-climàtic amb el seu mecanisme.',
              pairs: [
                { id: 'oc1', left: 'Aflorament (Upwelling)', right: 'Ascens d’aigua profunda freda i rica en nutrients a costes' },
                { id: 'oc2', left: 'Inèrcia tèrmica oceànica', right: 'Suavitza els extrems tèrmics costaners respecte a l’interior' },
                { id: 'oc3', left: 'Expansió tèrmica marina', right: 'L’aigua càlida ocupa més volum i fa pujar el nivell del mar' },
                { id: 'oc4', left: 'AMOC', right: 'Circulació atlàntica de retorn profund' }
              ],
              explanation:
                'Atmosfera i oceà funcionen com un sistema inseparable.'
            }
          ]
        }
      ]
    },
    {
      id: 'clim-u3',
      number: 3,
      title: 'Classificació climàtica i variabilitat acoblada',
      objective: 'Dominar Köppen-Geiger, el clima mediterrani i les DANA, ENSO/NAO i els sistemes monsònics.',
      lessons: [
        {
          id: 'clim-u3-l1',
          number: '3.1',
          title: 'Sistema de Köppen-Geiger i lectura de climogrames',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'Köppen classifica els climes mundials en 5 grups (A tropical, B àrid, C temperat, D continental, E polar) vinculats als biomes. En un climograma, quan la corba tèrmica (°C) queda per sobre de les barres de pluja (mm, a escala 1 °C = 2 mm), hi ha mesos secs.',
            keyConcepts: [
              {
                term: 'Índex de Gaussen (P < 2T)',
                definition: 'Permet detectar ràpidament la sequera estival característica del clima mediterrani Csa.'
              },
              {
                term: 'Grup B determinat per aridesa',
                definition: 'És l’únic grup definit pel dèficit hídric (precipitació < evapotranspiració) i no per llindars tèrmics.'
              }
            ],
            formulaOrExample: {
              label: 'Desglossament de Csa (litoral català)',
              content: 'C (mes fred 0–18 °C) · s (estiu sec) · a (mes càlid ≥ 22 °C)',
              isCode: false
            },
            commonPitfall: 'Pensar que tots els deserts (Grup B) són càlids: existeixen deserts freds com el de Gobi (BWk).'
          },
          exercises: [
            {
              id: 'clim-u3-l1-e1',
              type: 'matching',
              prompt: 'Relaciona cada codi de Köppen amb el seu clima.',
              pairs: [
                { id: 'kp1', left: 'Af (Selva equatorial)', right: 'Càlid tot l’any i pluja abundant tots els mesos' },
                { id: 'kp2', left: 'BWh (Desert càlid)', right: 'Evaporació molt superior a la precipitació' },
                { id: 'kp3', left: 'Csa (Mediterrani)', right: 'Hiverns suaus, estius càlids i secs' },
                { id: 'kp4', left: 'Cfb (Oceànic)', right: 'Temperat humit tot l’any amb estiu fresc' }
              ],
              explanation:
                'El codi de tres lletres resumeix temperatura i règim pluviomètric.'
            },
            {
              id: 'clim-u3-l1-e2',
              type: 'fill-blank',
              prompt: 'Identifica el significat de la segona lletra "s" a Csa.',
              before: 'En la notació de Köppen, "s" indica que l’estació més seca coincideix amb l’',
              after: '.',
              choices: ['estiu', 'hivern', 'tardor', 'tot l’any'],
              correctChoice: 'estiu',
              explanation:
                'La sequera estival defineix el caràcter mediterrani.'
            },
            {
              id: 'clim-u3-l1-e3',
              type: 'multiple-choice',
              prompt: 'Quin criteri defineix els climes del grup B respecte a A, C, D i E?',
              options: [
                'El balanç hídric negatiu (precipitació anual inferior a l’evapotranspiració potencial).',
                'Neu permanent tot l’any.',
                'Estar sempre a nivell del mar.',
                'Pluges superiors a 2.000 mm.'
              ],
              correctIndex: 0,
              explanation:
                'Compara la pluja disponible amb la demanda evaporativa de la temperatura.'
            },
            {
              id: 'clim-u3-l1-e4',
              type: 'multiple-choice',
              prompt: 'Observant un climograma amb escala clàssica 1 °C = 2 mm, què indica que la línia de temperatura superi les barres de pluja al juliol i agost?',
              options: [
                'Mesos d’aridesa o dèficit hídric estival (P < 2T).',
                'Inundacions monsòniques.',
                'Clima polar de tundra.',
                'Error en els termòmetres.'
              ],
              correctIndex: 0,
              explanation:
                'És la signatura gràfica universal del clima mediterrani.'
            }
          ]
        },
        {
          id: 'clim-u3-l2',
          number: '3.2',
          title: 'Clima mediterrani, gota freda (DANA) i pluges torrencials',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'La conca mediterrània és una piscina d’aigua relativament tancada que a finals d’estiu i tardor arriba a 25–28 °C. Quan una bossa d’aire fred en alçada es despenja del Jet Stream i queda aïllada (DANA — Depressió Aïllada en Nivells Alts), el contrast tèrmic vertical dispara una convecció explosiva alimentada pel vapor mediterrani.',
            keyConcepts: [
              {
                term: 'Anatomia d’una DANA',
                definition: 'Aire molt fred a ~5,5 km (500 hPa, -20 °C) sobre un mar càlid amb flux humit marítim de llevant en superfície.'
              },
              {
                term: 'Efecte orogràfic litoral',
                definition: 'Les serralades paral·leles a la costa forcen l’ascens brusc d’aquest aire humit, descarregant >150–200 mm en poques hores.'
              }
            ],
            formulaOrExample: {
              label: 'Ingredients d’episodi torrencial de tardor',
              content: 'Mar Mediterrani càlid (vapor) + DANA en alçada (aire fred) + Vent de llevant + Relleu litoral',
              isCode: false
            },
            commonPitfall: 'Pensar que tota DANA produeix inundacions catastròfiques: només genera pluges extremes si coincideix amb flux persistent humit en superfície i inestabilitat adequada.'
          },
          exercises: [
            {
              id: 'clim-u3-l2-e1',
              type: 'multiple-choice',
              prompt: 'Què significa exactament l’acrònim meteorològic DANA?',
              options: [
                'Depressió Aïllada en Nivells Alts (bossa d’aire fred separada de la circulació general del Jet Stream en alçada).',
                'Desbordament Anòmal de Núvols Atlàntics.',
                'Depressió Anticiclònica Nord-Africana.',
                'Dinàmica Atmosfèrica de Nivell Àrid.'
              ],
              correctIndex: 0,
              explanation:
                'És la denominació tècnica precisa d’allò que popularment s’anomenava "gota freda".'
            },
            {
              id: 'clim-u3-l2-e2',
              type: 'fill-blank',
              prompt: 'Identifica la direcció del vent superficial a Catalunya/València que aporta màxima humitat marina contra les serralades.',
              before: 'Un flux persistent de ',
              after: ' (est / sud-est) carrega l’aire de vapor procedent del Mediterrani i xoca contra les serralades litorals.',
              choices: ['llevant', 'mestral', 'tramuntana', 'ponent'],
              correctChoice: 'llevant',
              explanation:
                'El vent de llevant (del mar cap a terra) recarrega contínuament els núvols convectius.'
            },
            {
              id: 'clim-u3-l2-e3',
              type: 'multiple-choice',
              prompt: 'Per què el pic de pluges torrencials al litoral mediterrani ocorre sobretot entre finals d’agost i novembre?',
              options: [
                'Perquè el mar acumula la màxima calor tèrmica després de l’estiu mentre ja comencen a baixar les primeres bosses d’aire fred polar de la tardor.',
                'Perquè al juliol el mar està massa fred.',
                'Perquè els alisis tropicals pugen fins a Barcelona a l’octubre.',
                'Per l’òrbita el·líptica de la Lluna.'
              ],
              correctIndex: 0,
              explanation:
                'El màxim contrast tèrmic mar-alçada es produeix a la tardor.'
            },
            {
              id: 'clim-u3-l2-e4',
              type: 'token-builder',
              prompt: 'Ordena la seqüència de formació d’un aiguat convectiu mediterrani.',
              instruction: 'Col·loca els factors causals.',
              tokens: [
                'Despenjament de bossa freda en alçada (500 hPa)',
                'Entrada de vent de llevant càlid i humit',
                'Ascens forçat per convecció i relleu',
                'Condensació massiva i alliberament de calor latent',
                'Tempestes estacionàries de gran intensitat'
              ],
              correctSequence: [
                'Despenjament de bossa freda en alçada (500 hPa)',
                'Entrada de vent de llevant càlid i humit',
                'Ascens forçat per convecció i relleu',
                'Condensació massiva i alliberament de calor latent',
                'Tempestes estacionàries de gran intensitat'
              ],
              separator: ' → ',
              explanation:
                'Quan el sistema es regenera al mateix punt (trens convectius), els acumulats disparen el risc hidrològic.'
            }
          ]
        },
        {
          id: 'clim-u3-l3',
          number: '3.3',
          title: 'Oscil·lacions ENSO i NAO (teleconnexions globals)',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'El clima varia any rere any per acoblaments oceà-atmosfera. El Niño/La Niña (ENSO) al Pacífic equatorial modula la temperatura planetària anual; a l’Atlàntic Nord, la NAO regula si les borrasques hivernals entren pel nord d’Europa (NAO+) o per la Mediterrània (NAO−).',
            keyConcepts: [
              {
                term: 'El Niño vs. La Niña',
                definition: 'El Niño: alisis febles, Pacífic oriental càlid, anys globals més càlids. La Niña: alisis forts, aflorament fred intens.'
              },
              {
                term: 'NAO+ vs. NAO−',
                definition: 'NAO+ dóna hiverns secs a Ibèria i plujosos a Escòcia/Noruega; NAO− desvia les borrasques cap al sud europeu.'
              }
            ],
            formulaOrExample: {
              label: 'Índex NAO',
              content: 'NAO = Pressió(Açores / Lisboa) − Pressió(Islàndia)',
              isCode: false
            },
            commonPitfall: 'Confondre El Niño (variabilitat natural de 2–7 anys) amb la tendència secular del canvi climàtic antropogènic.'
          },
          exercises: [
            {
              id: 'clim-u3-l3-e1',
              type: 'multiple-choice',
              prompt: 'Quin patró hivernal afavoreix hiverns secs a la península Ibèrica i borrasques freqüents al nord d’Europa?',
              options: [
                'NAO+ (anticicló de les Açores potent i baixa d’Islàndia profunda)',
                'NAO−',
                'Extinció dels alisis polars',
                'Erupció al mar Bàltic'
              ],
              correctIndex: 0,
              explanation:
                'Empeny el Jet Stream atlàntic cap al nord.'
            },
            {
              id: 'clim-u3-l3-e2',
              type: 'fill-blank',
              prompt: 'Identifica la fase de l’ENSO amb aigües superficials anòmalament càlides davant el Perú.',
              before: 'Quan s’afebleixen els alisis del Pacífic i s’escalfa el Pacífic equatorial oriental, som a la fase ',
              after: '.',
              choices: ['El Niño', 'La Niña', 'NAO negativa', 'Albedo positiva'],
              correctChoice: 'El Niño',
              explanation:
                'S’interromp l’aflorament fred ric en pesca al Perú.'
            },
            {
              id: 'clim-u3-l3-e3',
              type: 'multiple-choice',
              prompt: 'Com impacta un El Niño intens la temperatura mitjana global d’aquell any?',
              options: [
                'L’eleva temporalment en +0,1 a +0,2 °C en alliberar calor oceànica cap a l’atmosfera.',
                'La fa baixar 1 °C.',
                'No surt mai del Pacífic.',
                'Congela l’Atlàntic.'
              ],
              correctIndex: 0,
              explanation:
                'Els pics tèrmics globals recents combinen tendència humana + El Niño.'
            },
            {
              id: 'clim-u3-l3-e4',
              type: 'matching',
              prompt: 'Relaciona cada fenomen amb el seu efecte característic.',
              pairs: [
                { id: 'os1', left: 'El Niño (ENSO+)', right: 'Aigües càlides al Pacífic oriental, sequera a Austràlia' },
                { id: 'os2', left: 'La Niña (ENSO−)', right: 'Alisis forts, aflorament fred intens al Perú' },
                { id: 'os3', left: 'NAO+', right: 'Pluges al nord d’Europa i estabilitat a Ibèria' },
                { id: 'os4', left: 'NAO−', right: 'Desviació de borrasques cap a la Mediterrània' }
              ],
              explanation:
                'Les teleconnexions mostren la interdependència del sistema terrestre.'
            }
          ]
        },
        {
          id: 'clim-u3-l4',
          number: '3.4',
          title: 'Monsons i dinàmica climàtica tropical',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'Un monsó és una inversió estacional de la direcció del vent impulsada per la diferència de capacitat calorífica entre terra i mar. A l’estiu, el continent asiàtic s’escalfa molt més de pressa que l’oceà Índic, creant una baixa tèrmica que aspira vents carregats d’humitat oceànica (pluges monsòniques vitals per a milers de milions de persones).',
            keyConcepts: [
              {
                term: 'Calor específica terra vs. mar',
                definition: 'La roca/sòl s’escalfa i es refreda molt més ràpid que l’aigua oceànica, invertint el gradient de pressió entre estiu i hivern.'
              },
              {
                term: 'Desplaçament de la ZCIT',
                definition: 'A l’estiu boreal la ZCIT migra cap al nord sobre l’Índia i el Sahel (pluges), i a l’hivern baixa al sud deixant l’estació seca.'
              }
            ],
            formulaOrExample: {
              label: 'Cicle del monsó asiàtic',
              content: 'Estiu: Continent calent (B) ← Vent humit del SO (Índic) → Pluges | Hivern: Continent fred (A) → Vent sec del NE',
              isCode: false
            },
            commonPitfall: 'Creure que "monsó" significa un tipus concret de tempesta: en climatologia defineix un règim de vents estacionals reversibles (amb estació humida i estació seca).'
          },
          exercises: [
            {
              id: 'clim-u3-l4-e1',
              type: 'multiple-choice',
              prompt: 'Quin principi físic explica la inversió estacional dels vents del monsó entre l’oceà Índic i el continent asiàtic?',
              options: [
                'La diferent calor específica entre terra i aigua: el continent s’escalfa molt més ràpidament a l’estiu (creant baixes pressions que atreuen aire humit del mar) i es refreda més a l’hivern.',
                'La rotació inversa de la Terra cada sis mesos.',
                'El desglaç dels pols al gener.',
                'Les marees lunars.'
              ],
              correctIndex: 0,
              explanation:
                'Funciona com una brisa marina gegantina a escala continental i estacional.'
            },
            {
              id: 'clim-u3-l4-e2',
              type: 'fill-blank',
              prompt: 'Completa el paper de la serralada de l’Himàlaia i l’altiplà del Tibet en el monsó asiàtic.',
              before: 'L’escalfament estival de l’elevat altiplà del Tibet reforça l’ascens d’aire i l’Himàlaia força la precipitació ',
              after: ' espectacular sobre el nord de l’Índia (com a Cherrapunji).',
              choices: ['orogràfica', 'anticiclònica', 'polar', 'adiabàtica seca'],
              correctChoice: 'orogràfica',
              explanation:
                'El relleu gegantí exprimeix tota la humitat arrossegada des de l’Índic.'
            },
            {
              id: 'clim-u3-l4-e3',
              type: 'multiple-choice',
              prompt: 'Quina regió africana depèn críticament de la migració estival cap al nord de la ZCIT per a la seva breu estació de pluges?',
              options: [
                'El Sahel (franja semiàrida al sud del Sàhara)',
                'El desert de Namíbia',
                'El delta del Nil mediterrani',
                'Les muntanyes de l’Atles del Marroc'
              ],
              correctIndex: 0,
              explanation:
                'El monsó de l’Àfrica Occidental porta les pluges de juliol-setembre al Sahel.'
            },
            {
              id: 'clim-u3-l4-e4',
              type: 'multiple-choice',
              prompt: 'Per què a l’hivern el monsó asiàtic porta temps majoritàriament sec a gran part de l’Índia?',
              options: [
                'Perquè el continent refredat desenvolupa altes pressions (Anticicló siberià/asiàtic) que envien aire sec del nord-est des de terra cap al mar.',
                'Perquè l’oceà Índic es congela.',
                'Perquè desapareix el vapor d’aigua del planeta.',
                'Perquè el Sol deixa d’il·luminar l’equador.'
              ],
              correctIndex: 0,
              explanation:
                'El vent bufa de l’interior continental sec cap a l’oceà.'
            }
          ]
        }
      ]
    },
    {
      id: 'clim-u4',
      number: 4,
      title: 'Paleoclimatologia, modelització i crisi climàtica',
      objective: 'Interpretar proxies, cicles orbitals de Milankovitch, escenaris SSP i punts d’inflexió.',
      lessons: [
        {
          id: 'clim-u4-l1',
          number: '4.1',
          title: 'Registres paleoclimàtics (proxies) i isòtops δ18O',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'Abans de 1850 reconstruïm el clima amb proxies naturals: testimonis de gel polar (bombolles d’aire directe fins a 800.000 anys), isòtops d’oxigen δ18O (que registren temperatura i volum de gel), anells d’arbres i sediments marins.',
            keyConcepts: [
              {
                term: 'Fraccionament isotòpic (δ18O)',
                definition: 'L’aigua lleugera (H2¹⁶O) s’evapora més fàcilment i queda retinguda en casquets glacials durant les glaciacions, enriquint l’oceà amb ¹⁸O pesant.'
              },
              {
                term: 'Bombolles fòssils',
                definition: 'Únic registre directe de composició atmosfèrica antiga (CO2, CH4, N2O).'
              }
            ],
            formulaOrExample: {
              label: 'Escales temporals de proxies',
              content: 'Anells d’arbres (anual, ~2 ka) · Gel antàrtic (800 ka) · Sediments marins (milions d’anys)',
              isCode: false
            },
            commonPitfall: 'Confondre resolució temporal (anual en arbres) amb extensió temporal (centenars de milers d’anys en gel i sediments).'
          },
          exercises: [
            {
              id: 'clim-u4-l1-e1',
              type: 'multiple-choice',
              prompt: 'Quin valor singular aporten els testimonis de gel de l’Antàrtida respecte d’altres proxies?',
              options: [
                'Conserven microbombolles reals d’aire antic atrapades, permetent mesurar directament el CO2 i CH4 del passat.',
                'Mostren dades horàries de vent.',
                'Cobreixen 500 milions d’anys.',
                'No necessiten laboratori.'
              ],
              correctIndex: 0,
              explanation:
                'El projecte EPICA Dome C arriba fins als 800.000 anys d’història atmosfèrica directa.'
            },
            {
              id: 'clim-u4-l1-e2',
              type: 'matching',
              prompt: 'Emparella cada proxy paleoclimàtic amb el tipus d’informació principal.',
              pairs: [
                { id: 'px1', left: 'Dendroclimatologia (anells)', right: 'Variacions anuals de pluja/estiu recents' },
                { id: 'px2', left: 'Bombolles en gel antàrtic', right: 'Gasos hivernacle directes fins a 800 ka' },
                { id: 'px3', left: 'Foraminífers marins (δ18O)', right: 'Volum de gel global i temperatura marina' },
                { id: 'px4', left: 'Pol·len en torberes', right: 'Evolució dels biomes i vegetació regional' }
              ],
              explanation:
                'La convergència de proxies independents valida els resultats.'
            },
            {
              id: 'clim-u4-l1-e3',
              type: 'fill-blank',
              prompt: 'Completa el comportament de l’isòtop lleuger ¹⁶O en les glaciacions.',
              before: 'Com que la molècula H2¹⁶O és més lleugera, s’evapora preferentment i queda segrestada als casquets polars, fent que les closques marines fòssils durant una glaciació tinguin valors de δ18O més ',
              after: '.',
              choices: ['alts', 'nuls', 'negatius extrems', 'idèntics'],
              correctChoice: 'alts',
              explanation:
                'En quedar més ¹⁸O a l’oceà, els foraminífers incorporen una proporció superior d’¹⁸O.'
            },
            {
              id: 'clim-u4-l1-e4',
              type: 'multiple-choice',
              prompt: 'Per què el registre d’anells d’arbres és tan valuós malgrat cobrir només pocs mil·lennis?',
              options: [
                'Perquè té resolució exacta any per any (datació absoluta) i és sensible a sequeres i temperatures d’estiu.',
                'Perquè creixen sota l’oceà.',
                'Perquè mesuren el CO2 directament.',
                'Perquè no canvien mai d’amplada.'
              ],
              correctIndex: 0,
              explanation:
                'Permeten calibrar sèries instrumentals recents i detectar megasequeres històriques.'
            }
          ]
        },
        {
          id: 'clim-u4-l2',
          number: '4.2',
          title: 'Cicles orbitals de Milankovitch i retroalimentació del carboni',
          durationMinutes: 6,
          xpReward: 35,
          brief: {
            summary:
              'Les glaciacions i interglacials del Quaternari són activades per petits canvis en la insolació estival a 65° N causats per tres cicles astronòmics (Milankovitch): excentricitat (~100.000 anys), obliqüitat (~41.000 anys) i precessió (~23.000 anys). El canvi orbital inicia el desglaç, però els feedbacks de l’albedo i del CO2 oceànic n’amplifiquen l’abast a escala planetària.',
            keyConcepts: [
              {
                term: 'Els tres paràmetres orbitals',
                definition: 'Excentricitat (forma de l’el·lipse) · Obliqüitat (inclinació de 22,1° a 24,5°) · Precessió (balanç de l’eix com una baldufa).'
              },
              {
                term: 'Per què el CO2 amplifica el cicle?',
                definition: 'Un oceà que s’escalfa dissol menys CO2 (llei de Henry) i l’allibera a l’atmosfera, propagant l’escalfament a tots dos hemisferis.'
              }
            ],
            formulaOrExample: {
              label: 'Periodicitats astronòmiques',
              content: 'Excentricitat: ~100 ka · Obliqüitat: ~41 ka · Precessió: ~23 ka',
              isCode: false
            },
            commonPitfall: 'Utilitzar els cicles de Milankovitch per explicar l’escalfament actual: segons la posició orbital, la Terra hauria d’estar tendint lentament cap a un lleuger refredament, no pas escalfant-se a velocitat rècord en segles.'
          },
          exercises: [
            {
              id: 'clim-u4-l2-e1',
              type: 'matching',
              prompt: 'Relaciona cada cicle de Milankovitch amb el seu moviment i període aproximat.',
              pairs: [
                { id: 'mk1', left: 'Excentricitat (~100.000 anys)', right: 'Variació de com d’el·líptica és l’òrbita terrestre' },
                { id: 'mk2', left: 'Obliqüitat (~41.000 anys)', right: 'Oscil·lació de l’angle de l’eix entre 22,1° i 24,5°' },
                { id: 'mk3', left: 'Precessió (~23.000 anys)', right: 'Moviment cònic de baldufa de l’eix de rotació' },
                { id: 'mk4', left: '65° N a l’estiu', right: 'Latitud crítica on sobreviu o es fon la neu perenne' }
              ],
              explanation:
                'Quan els estius a 65° N són frescos, la neu s’acumula any rere any i dispara una glaciació.'
            },
            {
              id: 'clim-u4-l2-e2',
              type: 'multiple-choice',
              prompt: 'Què demostra comparar els cicles de Milankovitch amb la tendència tèrmica des de 1850?',
              options: [
                'Els cicles orbitals actuen en escales de desenes de milers d’anys i no poden explicar un salt tèrmic tan sobtat en 170 anys.',
                'Els cicles orbitals canvien cada cinc anys.',
                'Els cicles orbitals provoquen emissions industrials.',
                'La Terra s’està acostant al Sol en espiral.'
              ],
              correctIndex: 0,
              explanation:
                'Les escales temporals difereixen en dos ordres de magnitud.'
            },
            {
              id: 'clim-u4-l2-e3',
              type: 'fill-blank',
              prompt: 'Explica el paper del CO2 en les transicions glacials naturals.',
              before: 'Tot i que els canvis orbitals donen el tret de sortida, el CO2 alliberat pels oceans en escalfar-se actua com a ',
              after: ' essencial per amplificar el canvi a escala global.',
              choices: ['retroalimentació', 'catalitzador volcànic', 'aerosol reflectant', 'escut magnètic'],
              correctChoice: 'retroalimentació',
              explanation:
                'Avui dia, en canvi, l’augment de CO2 és el forçament inicial directe per combustió fòssil.'
            },
            {
              id: 'clim-u4-l2-e4',
              type: 'multiple-choice',
              prompt: 'Quin efecte té una obliqüitat major (eix inclinat a 24,5° en lloc de 22,1°) sobre el clima?',
              options: [
                'Amplifica el contrast entre estacions: estius més càlids i hiverns més freds a latituds mitjanes i altes.',
                'Elimina completament les quatre estacions.',
                'Atura la circulació de Hadley.',
                'Redueix l’albedo de l’equador a zero.'
              ],
              correctIndex: 0,
              explanation:
                'Més inclinació = estacionalitat més marcada.'
            }
          ]
        },
        {
          id: 'clim-u4-l3',
          number: '4.3',
          title: 'Models climàtics (GCM), atribució i escenaris SSP de l’IPCC',
          durationMinutes: 6,
          xpReward: 35,
          brief: {
            summary:
              'Els Models de Circulació General (GCM / Earth System Models) divideixen l’atmosfera, oceans i terra en cel·les tridimensionals resolent les equacions de Navier-Stokes, radiació i termodinàmica. Es validen amb hindcasting històric. Per projectar el futur fins al 2100, l’IPCC AR6 empra els escenaris SSP (des de SSP1-1.9, compatible amb +1,5 °C, fins a SSP5-8.5 d’emissions extremes).',
            keyConcepts: [
              {
                term: 'Estudis d’atribució',
                definition: 'Comparar simulacions només amb forçaments naturals (sol + volcans) vs. naturals + humans demostra inequívocament la responsabilitat humana de l’escalfament recent.'
              },
              {
                term: 'ECS (Sensibilitat Climàtica d’Equilibri)',
                definition: 'Escalfament final esperat en doblar el CO2 preindustrial (de 280 a 560 ppm): estimació central al voltant de ~3,0 °C.'
              }
            ],
            formulaOrExample: {
              label: 'Pressupost de carboni i escenaris',
              content: 'SSP1-1.9 (zero net ~2050) · SSP2-4.5 (trajectòria intermèdia) · SSP5-8.5 (crema fòssil intensa)',
              isCode: false
            },
            commonPitfall: 'Confondre un model climàtic (estadística física a llarg termini) amb una predicció meteorològica diària (caos determinista a 7–14 dies).'
          },
          exercises: [
            {
              id: 'clim-u4-l3-e1',
              type: 'multiple-choice',
              prompt: 'Si no podem predir amb exactitud si plourà a Girona d’aquí a 30 dies, per què sí que són fiables les projeccions climàtiques per al 2050–2100?',
              options: [
                'Perquè la meteorologia prediu la trajectòria concreta i caòtica d’una borrasca (condicions inicials), mentre que la climatologia calcula l’estadística d’equilibri regida per la conservació d’energia (condicions de contorn).',
                'Perquè els models climàtics inventen dades lineals sense física.',
                'Perquè al 2050 no hi haurà borrasques.',
                'Perquè s’utilitzen horòscops estadístics.'
              ],
              correctIndex: 0,
              explanation:
                'No pots saber si la propera ona d’una piscina serà alta o baixa en un segon concret, però saps amb certesa que si encens la calefacció de l’aigua, la temperatura mitjana pujarà!'
            },
            {
              id: 'clim-u4-l3-e2',
              type: 'fill-blank',
              prompt: 'Completa el mètode de validació històrica dels models climàtics.',
              before: 'Executar un model cap enrere sobre dades del segle XX o paleoclimàtiques per verificar-ne l’exactitud s’anomena ',
              after: '.',
              choices: ['hindcasting', 'albedo', 'coriolis', 'upwelling'],
              correctChoice: 'hindcasting',
              explanation:
                'Els models validats per hindcasting reprodueixen fidelment l’escalfament històric només quan inclouen emissions humanes.'
            },
            {
              id: 'clim-u4-l3-e3',
              type: 'multiple-choice',
              prompt: 'Quin valor central estima l’IPCC AR6 per a la Sensibilitat Climàtica d’Equilibri (ECS) en doblar la concentració de CO2?',
              options: ['Al voltant de +3,0 °C', '+0,1 °C', '+15 °C', '-2,0 °C'],
              correctIndex: 0,
              explanation:
                'El rang molt probable acotat a l’AR6 és de 2,5 °C a 4,0 °C, amb millor estimació a 3 °C.'
            },
            {
              id: 'clim-u4-l3-e4',
              type: 'matching',
              prompt: 'Relaciona cada escenari SSP amb el seu perfil d’emissions.',
              pairs: [
                { id: 'ss1', left: 'SSP1-1.9', right: 'Descarbonització ràpida, límit proper a +1,5 °C' },
                { id: 'ss2', left: 'SSP2-4.5', right: 'Trajectòria intermèdia amb polítiques moderades (~2,7 °C)' },
                { id: 'ss3', left: 'SSP5-8.5', right: 'Creixement fòssil intens sense mitigació (>4 °C)' },
                { id: 'ss4', left: 'Hindcast natural', right: 'Simulació sense GEH humans (no explica l’escalfament post-1970)' }
              ],
              explanation:
                'El futur no està fixat en un sol escenari: depèn directament de les emissions acumulades.'
            }
          ]
        },
        {
          id: 'clim-u4-l4',
          number: '4.4',
          title: 'Punts d’inflexió climàtics (Tipping Points) i mitigació',
          durationMinutes: 6,
          xpReward: 40,
          brief: {
            summary:
              'Alguns components del sistema Terra tenen comportament no lineal: un cop superat un llindar tèrmic crític (Tipping Point), s’activen bucles d’autoalimentació difícils de revertir a escala humana (ex. desglaç irreversible de Groenlàndia/Antàrtida Occidental, degradació del permagel àrtic amb alliberament de metà i CO2, o sabanització de l’Amazònia).',
            keyConcepts: [
              {
                term: 'Permagel (Permafrost)',
                definition: 'Sòl permanentment glaçat a l’hemisferi nord que guarda gairebé el doble de carboni del que hi ha actualment a l’atmosfera.'
              },
              {
                term: 'Cada dècima de grau compta',
                definition: 'El risc d’activar múltiples tipping points creix dràsticament entre +1,5 °C, +2,0 °C i +3,0 °C; reduir emissions té efecte lineal immediat sobre el màxim tèrmic.'
              }
            ],
            formulaOrExample: {
              label: 'Relació TCRE (Transient Climate Response to Cumulative Emissions)',
              content: 'ΔT és gairebé proporcional a les gigatones acumulades totals de CO2 emeses',
              isCode: false
            },
            commonPitfall: 'Caure en el fatalisme ("com que ja hem passat +1,2 °C ja no serveix de res"): cada tona de CO2 evitada estalvia escalfament futur addicional i redueix riscos en cascada.'
          },
          exercises: [
            {
              id: 'clim-u4-l4-e1',
              type: 'multiple-choice',
              prompt: 'Què defineix un "Punt d’inflexió climàtic" (Tipping Point)?',
              options: [
                'Un llindar crític a partir del qual un subsistema (com un casquet glacial o un bosc) entra en un canvi autosostingut difícil o impossible de revertir en segles.',
                'La temperatura exacte en què bullen els oceans.',
                'El dia més calorós de cada estiu.',
                'Un error de calibratge en un satèl·lit.'
              ],
              correctIndex: 0,
              explanation:
                'Implica histèresi: aturar el canvi requereix no només frenar, sinó refredar molt per sota del llindar.'
            },
            {
              id: 'clim-u4-l4-e2',
              type: 'fill-blank',
              prompt: 'Identifica el dipòsit de carboni orgànic congelat a la tundra boreal que pot alliberar CO2 i metà en fondre’s.',
              before: 'El desglaç accelerat del ',
              after: ' reactiva la descomposició microbiana de matèria orgànica antiga, creant una retroalimentació amplificadora.',
              choices: ['permagel', 'ozó', 'granit', 'coral'],
              correctChoice: 'permagel',
              explanation:
                'El permagel siberià, canadenc i d’Alaska emmagatzema ~1.500 Gt de carboni.'
            },
            {
              id: 'clim-u4-l4-e3',
              type: 'multiple-choice',
              prompt: 'Què indica la llei física de la TCRE (Resposta Climàtica Transitòria a les Emissions Acumulades)?',
              options: [
                'Que l’escalfament global màxim és proporcional a la quantitat total acumulada de CO2 emès, de manera que arribar a emissions netes zero estabilitza la temperatura.',
                'Que el CO2 desapareix de l’atmosfera en 5 anys.',
                'Que reduir emissions no té cap efecte fins d’aquí a 500 anys.',
                'Que només compta el CO2 emès l’últim any.'
              ],
              correctIndex: 0,
              explanation:
                'Aquesta linealitat demostra el valor directe de cada reducció d’emissions avui.'
            },
            {
              id: 'clim-u4-l4-e4',
              type: 'matching',
              prompt: 'Relaciona cada element crític del sistema Terra amb el seu principal mecanisme de risc.',
              pairs: [
                { id: 'tp1', left: 'Casquet de Groenlàndia', right: 'Pèrdua d’albedo i pujada plurimètrica del nivell del mar' },
                { id: 'tp2', left: 'Permagel àrtic', right: 'Alliberament de CH4 i CO2 per descomposició microbiana' },
                { id: 'tp3', left: 'Selva amazònica', right: 'Transició a sabana per sequera i pèrdua de reciclatge de pluja' },
                { id: 'tp4', left: 'Coralls tropicals', right: 'Blanquejament massiu per onades de calor marines i acidificació' }
              ],
              explanation:
                'Protegir aquests subsistemes és l’objectiu central de limitar l’escalfament global.'
            }
          ]
        }
      ]
    }
  ]
};
