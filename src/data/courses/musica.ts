import { Course } from '../../types/curriculum';

export const musicaCourse: Course = {
  id: 'produccio-musical',
  code: 'MUS-215',
  title: 'Producció Musical: Acústica, Síntesi, Mescla i Màster',
  subtitle: 'Enginyeria del so integral: física acústica, disseny sonor, dinàmica i masterització',
  department: 'Conservatori i Grau en Tecnologia Sonora',
  area: 'Ciència i Tècnica',
  ects: 9,
  level: 'Intermedi – Avançat · Grau',
  accentColor: '#7C3AED',
  description:
    'Formació tècnica profunda per produir, sintetitzar, mesclar i masteritzar música amb criteri d’enginyer. Cobreix acústica física i corbes psicoacústiques de Fletcher-Munson, conversió A/D i LUFS, síntesi subtractiva i FM/Wavetable, equalització quirúrgica, compressió paral·lela/Sidechain, processament Mid-Side, acústica de sala i masterització per a streaming.',
  learningOutcomes: [
    'Aplicar principis d’acústica física, psicoacústica (Fletcher-Munson) i àudio digital (Nyquist, dithering, dBFS/LUFS).',
    'Dissenyar timbres complexos mitjançant síntesi subtractiva, modulació de freqüència (FM) i taules d’ona (Wavetable).',
    'Executar mescles clares amb EQ paramètrica, compressors (VCA, FET, Opto), reverbs en enviament i processament Mid-Side.',
    'Optimitzar l’acústica d’un estudi, capturar en estèreo (XY/ORTF) i completar una cadena de masterització sense distorsió inter-sample.'
  ],
  bibliography: [
    'Huber, D. M., & Runstein, R. E. (2018). Modern Recording Techniques. Routledge.',
    'Owsinski, B. (2022). The Mixing Engineer’s Handbook. Bobby Owsinski Media Group.',
    'Katz, B. (2014). Mastering Audio: The Art and the Science. Focal Press.',
    'Roads, C. (1996). The Computer Music Tutorial. MIT Press.'
  ],
  glossary: [
    {
      term: 'Teorema de Nyquist-Shannon',
      unitNumber: 1,
      definition: 'La freqüència de mostreig (fs) ha de ser ≥ 2 × f_max per evitar l’aliasing.',
      referenceFormula: 'fs ≥ 2 · f_max (44,1 kHz → 22,05 kHz)'
    },
    {
      term: 'LUFS (Loudness Units Full Scale)',
      unitNumber: 1,
      definition: 'Unitat psicoacústica estàndard (ITU-R BS.1770) que mesura la sonoritat percebuda ponderada per freqüència i temps, a diferència dels pics en dBFS.',
      referenceFormula: 'Objectiu streaming: ~ -14 LUFS integrats · True Peak ≤ -1,0 dBTP'
    },
    {
      term: 'Envoltant ADSR',
      unitNumber: 2,
      definition: 'Contorn temporal de modulació: Attack, Decay, Sustain (nivell) i Release.',
      referenceFormula: 'A (ms) · D (ms) · S (%) · R (ms)'
    },
    {
      term: 'Processament Mid-Side (M/S)',
      unitNumber: 3,
      definition: 'Descomposició d’un senyal estèreo en suma central (Mid = L+R) i diferència lateral (Side = L-R) per equalitzar o comprimir centre i laterals per separat.',
      referenceFormula: 'Mid = (L + R) / 2  ·  Side = (L - R) / 2'
    },
    {
      term: 'True Peak (dBTP)',
      unitNumber: 4,
      definition: 'Nivell real de l’ona reconstruïda entre mostres digitals (inter-sample peaks). Pot superar 0 dBTP encara que cap mostra individual passi de 0 dBFS.',
      referenceFormula: 'Limitador final amb Oversampling x4 i sostre a -1,0 dBTP'
    }
  ],
  units: [
    {
      id: 'mus-u1',
      number: 1,
      title: 'Acústica física, psicoacústica i àudio digital',
      objective: 'Dominar l’espectre harmònic, la percepció auditiva, el mostreig i les escales dBFS/LUFS.',
      lessons: [
        {
          id: 'mus-u1-l1',
          number: '1.1',
          title: 'Ona sonora, fonamental i sèrie harmònica',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'Un so musical es compon d’una freqüència fonamental (f0, que defineix l’altura de la nota) i múltiples enters (2f0, 3f0, 4f0...) anomenats harmònics, la distribució d’amplitud dels quals defineix el timbre. L’espectre audible humà s’estén aproximadament de 20 Hz a 20.000 Hz.',
            keyConcepts: [
              {
                term: 'Relació d’octava',
                definition: 'Doblar la freqüència puja exactament una octava: La3 = 220 Hz, La4 = 440 Hz, La5 = 880 Hz.'
              },
              {
                term: 'Cancel·lació de fase',
                definition: 'Dues ones idèntiques desfasades 180° produeixen interferència destructiva i silenci.'
              }
            ],
            formulaOrExample: {
              label: 'Sèrie harmònica de La2 (110 Hz)',
              content: 'f1 = 110 Hz · f2 = 220 Hz (8a) · f3 = 330 Hz (5a) · f4 = 440 Hz (15a)',
              isCode: false
            },
            commonPitfall: 'Mesclar greus amb plugins estèreo sense comprovar la correlació de fase pot fer desaparèixer el baix en sistemes mono.'
          },
          exercises: [
            {
              id: 'mus-u1-l1-e1',
              type: 'multiple-choice',
              prompt: 'Què diferencia principalment un violí d’un clarinet tocant la mateixa nota (La4 = 440 Hz) al mateix volum?',
              options: [
                'L’amplitud relativa dels harmònics i l’atac del transitori (el timbre).',
                'La velocitat del so per l’aire.',
                'La freqüència fonamental.',
                'La profunditat de bits de la sala.'
              ],
              correctIndex: 0,
              explanation:
                'La fonamental fixa la nota, però el perfil harmònic i l’atac defineixen l’instrument.'
            },
            {
              id: 'mus-u1-l1-e2',
              type: 'fill-blank',
              prompt: 'Calcula la freqüència una octava per sobre de 220 Hz.',
              before: 'Si la fonamental és 220 Hz, la seva octava superior correspon a ',
              after: ' Hz.',
              choices: ['440', '330', '240', '880'],
              correctChoice: '440',
              explanation:
                'Cada octava duplica la freqüència.'
            },
            {
              id: 'mus-u1-l1-e3',
              type: 'matching',
              prompt: 'Associa cada banda freqüencial amb el seu rol en mescla.',
              pairs: [
                { id: 'sp1', left: '20 – 60 Hz (Subgreus)', right: 'Cos profund del bombo i sub-baix' },
                { id: 'sp2', left: '200 – 500 Hz (Medis-greus)', right: 'Calidesa i possible embossament ("mud")' },
                { id: 'sp3', left: '2 – 5 kHz (Medis-aguts)', right: 'Presència vocal i atac de guitarres' },
                { id: 'sp4', left: '10 – 20 kHz (Aguts)', right: 'Aire, brillantor i plats' }
              ],
              explanation:
                'Identificar cada zona d’oïda és la base de tota decisió d’EQ.'
            },
            {
              id: 'mus-u1-l1-e4',
              type: 'multiple-choice',
              prompt: 'Què passa quan dues ones idèntiques se sumen exactament en contrafase (180°)?',
              options: [
                'Es produeix interferència destructiva i el senyal resultant s’anul·la.',
                'El volum es duplica (+6 dB).',
                'La freqüència es multiplica per quatre.',
                'Es genera reverberació.'
              ],
              correctIndex: 0,
              explanation:
                'Els valors positius i negatius s’anul·len mútuament.'
            }
          ]
        },
        {
          id: 'mus-u1-l2',
          number: '1.2',
          title: 'Psicoacústica: corbes de Fletcher-Munson i emmascarament',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'L’oïda humana NO és plana. Segons les corbes d’igual sonoritat (Fletcher-Munson / ISO 226), som extremadament sensibles entre 2 kHz i 5 kHz (zona del crit humà i claredat de la parla) i molt menys sensibles als subgreus i aguts extrems a baix volum. A mesura que apugem els monitors, percebem més greus i aguts proporcionalment.',
            keyConcepts: [
              {
                term: 'Efecte del volum de monitoratge',
                definition: 'Mesclar sempre molt fort enganya: et fa creure que hi ha prou greus quan a volum domèstic la mescla quedarà fina.'
              },
              {
                term: 'Calibratge a ~78–83 dB SPL',
                definition: 'És la finestra on la resposta auditiva és més equilibrada sense fatigues ràpides.'
              }
            ],
            formulaOrExample: {
              label: 'Sensibilitat màxima auditiva',
              content: '2.000 Hz – 5.000 Hz (ressonància natural del canal auditiu extern)',
              isCode: false
            },
            commonPitfall: 'Comparar dues versions d’una mescla on una sona 1,5 dB més forta: el cervell interpreta automàticament la més forta com a "millor" encara que tingui pitjor timbre.'
          },
          exercises: [
            {
              id: 'mus-u1-l2-e1',
              type: 'multiple-choice',
              prompt: 'Per què quan escoltes la teva mescla a volum molt baix desapareixen primer el bombo greu i els plats aguts, i només se sent clarament la veu o caixa?',
              options: [
                'Per les corbes d’igual sonoritat (Fletcher-Munson): a baix SPL l’oïda perd molta sensibilitat als extrems greus i aguts respecte als mitjans (2–5 kHz).',
                'Perquè els plugins d’EQ es desactiven a baix volum.',
                'Perquè el baix viatja més lentament que els mitjans.',
                'Per una limitació del cable USB.'
              ],
              correctIndex: 0,
              explanation:
                'Revisar la mescla a volum molt fluix és un truc clàssic d’estudi per validar el balanç dels mitjans i la veu!'
            },
            {
              id: 'mus-u1-l2-e2',
              type: 'fill-blank',
              prompt: 'Indica la franja freqüencial on l’oïda humana presenta la seva sensibilitat màxima.',
              before: 'A causa de la ressonància del conducte auditiu, percebem amb més sensibilitat la banda entre ',
              after: ' kHz.',
              choices: ['2 i 5', '0,02 i 0,06', '15 i 20', '0,1 i 0,2'],
              correctChoice: '2 i 5',
              explanation:
                'Aquesta zona concentra la intel·ligibilitat de les consonants i l’agressivitat si s’hi acumula energia.'
            },
            {
              id: 'mus-u1-l2-e3',
              type: 'multiple-choice',
              prompt: 'Per què és imprescindible igualar el volum (Level Matching) abans de jutjar si un compressor o EQ millora una pista?',
              options: [
                'Per evitar el biaix psicoacústic que fa sonar més ric i punchy qualsevol senyal pel simple fet d’estar 1 o 2 dB més alt.',
                'Per estalviar bateria de l’ordinador.',
                'Perquè els compressors no funcionen si no s’iguala el guany.',
                'Per evitar l’aliasing de Nyquist.'
              ],
              correctIndex: 0,
              explanation:
                'El Level Matching és l’únic mètode objectiu per avaluar canvis de timbre i dinàmica.'
            },
            {
              id: 'mus-u1-l2-e4',
              type: 'multiple-choice',
              prompt: 'Què aprofita la psicoacústica del "fonamental absent" (missing fundamental) en altaveus petits de mòbil?',
              options: [
                'Si un baix a 50 Hz té harmònics clars a 100 Hz i 150 Hz, el cervell reconstrueix la sensació de la nota greu encara que l’altaveu no pugui reproduir els 50 Hz.',
                'Puja el guany del subgreu a +24 dB fins que petin les membranes.',
                'Retalla tots els mitjans.',
                'Converteix l’àudio a 8 bits.'
              ],
              correctIndex: 0,
              explanation:
                'Afegir una mica de saturació harmònica al baix fa que s’entengui en auriculars i altaveus petits.'
            }
          ]
        },
        {
          id: 'mus-u1-l3',
          number: '1.3',
          title: 'Mostreig Nyquist, quantització i dithering',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'Digitalitzar àudio implica mostrejar el temps (Sample Rate, Hz) i quantitzar l’amplitud (Bit Depth). El Sample Rate marca l’amplada de banda (fs / 2); el Bit Depth fixa el rang dinàmic (~6 dB per bit). En reduir de 24 a 16 bits al final, apliquem Dithering per convertir la distorsió de truncament en un soroll blanc gairebé inaudible.',
            keyConcepts: [
              {
                term: '44,1 kHz / 48 kHz vs. 96 kHz',
                definition: '96 kHz no millora per se l’oïda humana, però redueix l’aliasing en plugins no lineals (saturadors) i permet estiraments temporals nets.'
              },
              {
                term: 'Dithering',
                definition: 'Només s’aplica una vegada, com a darrer pas en exportar un màster de 24/32 bits cap a 16 bits.'
              }
            ],
            formulaOrExample: {
              label: 'Rang dinàmic teòric',
              content: 'DR ≈ 6,02 × N_bits + 1,76 dB  →  16 bits = 96 dB · 24 bits = 144 dB',
              isCode: false
            },
            commonPitfall: 'Aplicar dithering múltiples vegades en exportacions intermèdies acumula soroll de fons innecessari.'
          },
          exercises: [
            {
              id: 'mus-u1-l3-e1',
              type: 'multiple-choice',
              prompt: 'Per què gravem a 24 bits si el format CD final és de 16 bits?',
              options: [
                'Perquè els 24 bits aporten 144 dB de rang dinàmic, permetent gravar amb molt headroom lluny del soroll de quantització.',
                'Perquè 24 bits permeten gravar fins a 96 kHz.',
                'Perquè dupliquen la velocitat del tempo.',
                'Perquè els plugins no suporten 16 bits.'
              ],
              correctIndex: 0,
              explanation:
                'La resolució en bits governa la precisió dinàmica i el llindar de soroll.'
            },
            {
              id: 'mus-u1-l3-e2',
              type: 'fill-blank',
              prompt: 'Aplica el criteri de Nyquist-Shannon.',
              before: 'Per capturar freqüències de fins a 20 kHz sense aliasing, cal mostrejar a més de ',
              after: ' kHz.',
              choices: ['40', '20', '10', '100'],
              correctChoice: '40',
              explanation:
                'fs > 2 × f_max = 40 kHz.'
            },
            {
              id: 'mus-u1-l3-e3',
              type: 'multiple-choice',
              prompt: 'Què és l’aliasing en àudio digital?',
              options: [
                'Freqüències generades per sobre de fs/2 que es reflecteixen cap a dins l’espectre audible com a tons artificials inharmònics.',
                'Un retard de latència en auriculars.',
                'L’eco d’una sala buida.',
                'Soroll de massa d’un cable.'
              ],
              correctIndex: 0,
              explanation:
                'Activar Oversampling en saturadors i limitadors evita aquest plegament espectral.'
            },
            {
              id: 'mus-u1-l3-e4',
              type: 'matching',
              prompt: 'Emparella cada concepte digital amb el seu efecte.',
              pairs: [
                { id: 'dg1', left: 'Sample Rate (Hz)', right: 'Freqüència màxima capturable (fs / 2)' },
                { id: 'dg2', left: 'Bit Depth (bits)', right: 'Rang dinàmic i relació senyal/soroll' },
                { id: 'dg3', left: 'Buffer Size (samples)', right: 'Compromís entre latència i càrrega de CPU' },
                { id: 'dg4', left: 'Dithering', right: 'Micro-soroll controlat en reduir a 16 bits' }
              ],
              explanation:
                'Controlar aquests quatre paràmetres assegura integritat tècnica des de la captura fins a l’entrega.'
            }
          ]
        },
        {
          id: 'mus-u1-l4',
          number: '1.4',
          title: 'Estructura de guany, dBFS i mesura LUFS',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              '0 dBFS és el límit absolut en punt fix digital: superar-lo produeix clipping. Una bona estructura de guany manté els senyals individuals cap a -18 dBFS RMS (-12/-6 dBFS de pic). A més, per mesurar la sonoritat percebuda d’una cançó sencera utilitzem LUFS (ponderats segons la sensibilitat humana), no pics simples.',
            keyConcepts: [
              {
                term: 'Peak vs. RMS vs. LUFS',
                definition: 'Peak mesura pics instantanis; RMS mitjana energètica; LUFS pondera freqüències (filtre K) per reflectir el volum humà real.'
              },
              {
                term: 'LRA (Loudness Range)',
                definition: 'Mesura la diferència dinàmica entre passatges suaus i forts al llarg del tema.'
              }
            ],
            formulaOrExample: {
              label: 'Referències de calibratge',
              content: 'Pistes en mescla: pics -12 a -6 dBFS · Pre-màster: pics ≤ -3 dBFS · Streaming: ~ -14 LUFS',
              isCode: false
            },
            commonPitfall: 'Confondre LUFS integrats (mitjana global de tota la peça) amb Short-Term LUFS (finestra de 3 segons).'
          },
          exercises: [
            {
              id: 'mus-u1-l4-e1',
              type: 'multiple-choice',
              prompt: 'Què passa en exportar un WAV de 24 bits si el canal màster arriba a +2,5 dBFS?',
              options: [
                'Es produeix clipping digital per truncament dels pics per sobre de 0 dBFS.',
                'Sona automàticament més càlid.',
                'El format WAV amplia el límit a +6 dBFS.',
                'Només afecta altaveus petits.'
              ],
              correctIndex: 0,
              explanation:
                'Els formats enters de 16 i 24 bits no poden representar cap valor superior a 0 dBFS.'
            },
            {
              id: 'mus-u1-l4-e2',
              type: 'fill-blank',
              prompt: 'Indica la unitat estàndard actual de mesura de sonoritat percebuda en streaming i radiodifusió.',
              before: 'Les plataformes de streaming normalitzen el volum dels temes segons la mesura integrada en ',
              after: '.',
              choices: ['LUFS', 'Hz', 'ms', 'BPM'],
              correctChoice: 'LUFS',
              explanation:
                'Loudness Units Full Scale (norma ITU-R BS.1770 / EBU R128).'
            },
            {
              id: 'mus-u1-l4-e3',
              type: 'multiple-choice',
              prompt: 'Per què ajustem l’entrada de plugins que modelen maquinari analògic al voltant de -18 dBFS RMS?',
              options: [
                'Perquè repliquen equips calibrats a 0 VU ≈ -18 dBFS i nivells propers a 0 dBFS sobrecarreguen la seva saturació interna.',
                'Per estalviar memòria RAM.',
                'Per convertir l’àudio a mono.',
                'Per desactivar Nyquist.'
              ],
              correctIndex: 0,
              explanation:
                'Treballar al punt dolç (sweet spot) de -18 dBFS dóna claredat i marge.'
            },
            {
              id: 'mus-u1-l4-e4',
              type: 'token-builder',
              prompt: 'Ordena el flux d’estructura de guany de principi a fi.',
              instruction: 'Ordena els passos.',
              tokens: [
                'Ajustar preamplificador amb pics a -12 dBFS',
                'Anivellar clips abans d’inserts',
                'Compensar guany després de cada procés',
                'Deixar headroom al bus màster (-4 dBFS)'
              ],
              correctSequence: [
                'Ajustar preamplificador amb pics a -12 dBFS',
                'Anivellar clips abans d’inserts',
                'Compensar guany després de cada procés',
                'Deixar headroom al bus màster (-4 dBFS)'
              ],
              separator: ' → ',
              explanation:
                'Mantenir nivells sans al llarg de tota la cadena facilita mesclar i masteritzar.'
            }
          ]
        }
      ]
    },
    {
      id: 'mus-u2',
      number: 2,
      title: 'Síntesi sonora i disseny tímbric avançat',
      objective: 'Esculpir sons amb síntesi subtractiva, filtres, ADSR, LFO, FM i Wavetable.',
      lessons: [
        {
          id: 'mus-u2-l1',
          number: '2.1',
          title: 'Oscil·ladors i formes d’ona clàssiques',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'La síntesi subtractiva comença amb oscil·ladors rics en harmònics (dent de serra, quadrada, soroll) per restar-ne freqüències amb un filtre. Cada forma d’ona bàsica té un espectre matemàtic determinat.',
            keyConcepts: [
              {
                term: 'Sawtooth (Dent de serra)',
                definition: 'Conté tots els harmònics (parells i senars). Base de baixos, brass i leads.'
              },
              {
                term: 'Square (Quadrada) i PWM',
                definition: 'Només harmònics senars (1, 3, 5...). Modular l’amplada de pols (PWM) aporta moviment espès tipus chorus.'
              }
            ],
            formulaOrExample: {
              label: 'Arquitectura subtractiva',
              content: 'VCO (Oscil·lador) → VCF (Filtre) → VCA (Amplificador) [modulats per ADSR i LFO]',
              isCode: false
            },
            commonPitfall: 'Intentar filtrar una ona sinusoidal pura esperant canvis tímbriks: només té fonamental i el filtre únicament n’altera el volum.'
          },
          exercises: [
            {
              id: 'mus-u2-l1-e1',
              type: 'matching',
              prompt: 'Relaciona cada forma d’ona amb el seu contingut harmònic.',
              pairs: [
                { id: 'w1', left: 'Sinusoidal', right: 'Només fonamental, zero harmònics' },
                { id: 'w2', left: 'Dent de serra (Saw)', right: 'Tots els harmònics, timbre brillant i dens' },
                { id: 'w3', left: 'Quadrada (Square)', right: 'Només harmònics senars, timbre buit' },
                { id: 'w4', left: 'Soroll blanc', right: 'Energia uniforme a totes les freqüències' }
              ],
              explanation:
                'Triar l’ona base correcta estalvia processament posterior.'
            },
            {
              id: 'mus-u2-l1-e2',
              type: 'multiple-choice',
              prompt: 'Per què la síntesi subtractiva parteix habitualment d’ones dent de serra o quadrades?',
              options: [
                'Perquè el filtre només pot atenuar freqüències; necessita un espectre ric inicial per poder-lo esculpir.',
                'Perquè la sinusoidal no es pot amplificar.',
                'Perquè consumeix menys CPU.',
                'Perquè els filtres afegeixen harmònics nous del no-res.'
              ],
              correctIndex: 0,
              explanation:
                'Aquesta és la lògica essencial del mètode subtractiu.'
            },
            {
              id: 'mus-u2-l1-e3',
              type: 'fill-blank',
              prompt: 'Completa el nom de la modulació de simetria d’una ona rectangular.',
              before: 'Modular l’amplada de pols d’una ona quadrada s’anomena ',
              after: ' (PWM) i genera un timbre ric en moviment.',
              choices: ['Pulse Width Modulation', 'Low Frequency Oscillation', 'Hard Sync', 'Frequency Modulation'],
              correctChoice: 'Pulse Width Modulation',
              explanation:
                'La PWM varia el cicle de treball contínuament.'
            },
            {
              id: 'mus-u2-l1-e4',
              type: 'token-builder',
              prompt: 'Ordena la ruta del senyal d’àudio en un sintetitzador subtractiu clàssic.',
              instruction: 'Col·loca els mòduls en sèrie.',
              tokens: ['Oscil·lador (VCO)', 'Mesclador de fonts', 'Filtre (VCF)', 'Amplificador (VCA)', 'Sortida'],
              correctSequence: ['Oscil·lador (VCO)', 'Mesclador de fonts', 'Filtre (VCF)', 'Amplificador (VCA)', 'Sortida'],
              separator: ' → ',
              explanation:
                'Generació → mescla → modelatge espectral → control d’amplitud.'
            }
          ]
        },
        {
          id: 'mus-u2-l2',
          number: '2.2',
          title: 'Filtres passa-baixos, pendent i ressonància',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'El filtre passa-baixos (LPF) deixa passar les freqüències sota el Cutoff i atenua les superiors a raó de 12 dB/oct o 24 dB/oct. La ressonància (Q) crea un pic d’èmfasi al voltant del Cutoff.',
            keyConcepts: [
              {
                term: 'Pendent (Slope)',
                definition: '24 dB/oct (4 pols) tanca molt més ràpid i contundentment que 12 dB/oct (2 pols).'
              },
              {
                term: 'Auto-oscil·lació',
                definition: 'Amb Q molt alta, el filtre realimenta fins a generar una ona sinusoidal al Cutoff.'
              }
            ],
            formulaOrExample: {
              label: 'Paràmetres del VCF',
              content: 'Cutoff (20 Hz – 20 kHz) · Slope (12 / 24 dB/oct) · Resonance (Q)',
              isCode: false
            },
            commonPitfall: 'Pujar massa la ressonància en un baix sense compensar el guany fa que quan el filtre passi per certes notes el subgreu desaparegui o saturi.'
          },
          exercises: [
            {
              id: 'mus-u2-l2-e1',
              type: 'interactive-lab',
              labType: 'lpf-filter',
              prompt: 'Laboratori de Síntesi: ajusta la freqüència de tall (Cutoff) i la ressonància (Q) per obtenir un baix càlid i focalitzat.',
              instruction: 'Arrossega els controls i prova el botó Escoltar nota.',
              targetDescription: 'Objectiu: Cutoff entre 400 Hz i 900 Hz, i Ressonància Q entre 3.0 i 6.0.',
              explanation:
                'Tallar entre 400 i 900 Hz domina els aguts mentre una Q moderada defineix el caràcter.'
            },
            {
              id: 'mus-u2-l2-e2',
              type: 'multiple-choice',
              prompt: 'Què indica un pendent de 24 dB/octava respecte a un de 12 dB/octava?',
              options: [
                'Atenua el doble de ràpid les freqüències més enllà del punt de tall.',
                'Deixa passar només 24 notes.',
                'Augmenta el volum en 24 dB.',
                'És menys precís.'
              ],
              correctIndex: 0,
              explanation:
                '4 pols ofereixen una caiguda molt més abrupta i "funky/moog".'
            },
            {
              id: 'mus-u2-l2-e3',
              type: 'fill-blank',
              prompt: 'Identifica el filtre invers que elimina els greus sobrants.',
              before: 'Un filtre ',
              after: ' (HPF) deixa passar els aguts i atenua les freqüències per sota del Cutoff.',
              choices: ['passa-alts', 'passa-baixos', 'notch', 'comb'],
              correctChoice: 'passa-alts',
              explanation:
                'L’HPF és indispensable per netejar fons greus.'
            },
            {
              id: 'mus-u2-l2-e4',
              type: 'multiple-choice',
              prompt: 'On apareix el pic d’èmfasi quan augmentem la Ressonància (Q)?',
              options: [
                'Just a la freqüència de tall (Cutoff).',
                'Sempre a 100 Hz.',
                'Una octava sota la fonamental.',
                'Només a 20 kHz.'
              ],
              correctIndex: 0,
              explanation:
                'Moure el Cutoff amb ressonància alta crea el clàssic escombrat ("filter sweep").'
            }
          ]
        },
        {
          id: 'mus-u2-l3',
          number: '2.3',
          title: 'Envoltants ADSR i modulació cíclica amb LFO',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'L’envoltant ADSR modela l’evolució d’un paràmetre cada cop que prems una tecla (Attack, Decay, Sustain —nivell!— i Release). El LFO (Low Frequency Oscillator, <20 Hz) modula contínuament de forma cíclica.',
            keyConcepts: [
              {
                term: 'Sustain és nivell (%)',
                definition: 'A, D i R són temps; Sustain és l’amplitud mantinguda mentre aguantes la nota.'
              },
              {
                term: 'LFO en destinacions clàssiques',
                definition: 'Pitch = Vibrato · Amplitud = Tremolo · Cutoff = Wobble / Auto-wah.'
              }
            ],
            formulaOrExample: {
              label: 'Perfil ADSR per a un Pad',
              content: 'Attack llarg (800 ms) · Decay suau · Sustain alt (85%) · Release llarg (1.500 ms)',
              isCode: false
            },
            commonPitfall: 'Assignar un Decay molt curt amb Sustain a 0% i preguntar-se per què no se sent la nota si també hi ha Attack llarg.'
          },
          exercises: [
            {
              id: 'mus-u2-l3-e1',
              type: 'multiple-choice',
              prompt: 'Quin dels quatre paràmetres d’una envoltant ADSR NO es mesura en segons ni mil·lisegons?',
              options: ['Sustain (es mesura en nivell o percentatge)', 'Attack', 'Decay', 'Release'],
              correctIndex: 0,
              explanation:
                'El temps de Sustain el decideix el dit de l’intèrpret aguantant la tecla.'
            },
            {
              id: 'mus-u2-l3-e2',
              type: 'matching',
              prompt: 'Relaciona cada tipus de so amb la seva configuració d’ADSR.',
              pairs: [
                { id: 'ad1', left: 'Pluck percussiu', right: 'Attack 0 ms, Decay curt, Sustain 0%' },
                { id: 'ad2', left: 'Pad ambiental lent', right: 'Attack llarg, Sustain alt, Release llarg' },
                { id: 'ad3', left: 'Orgue elèctric', right: 'Attack 0 ms, Sustain 100%, Release curt' },
                { id: 'ad4', left: 'Bombo electrònic', right: 'Envoltant molt ràpida aplicada també al Pitch' }
              ],
              explanation:
                'L’ADSR tant al VCA com al VCF defineix l’articulació musical.'
            },
            {
              id: 'mus-u2-l3-e3',
              type: 'fill-blank',
              prompt: 'Identifica l’efecte obtingut en modular el Pitch amb un LFO a 5 Hz.',
              before: 'Enviar un LFO lent a l’afinació (Pitch) de l’oscil·lador genera un efecte de ',
              after: '.',
              choices: ['vibrato', 'tremolo', 'sidechain', 'flanger'],
              correctChoice: 'vibrato',
              explanation:
                'Vibrato = Pitch; Tremolo = Volum.'
            },
            {
              id: 'mus-u2-l3-e4',
              type: 'multiple-choice',
              prompt: 'Què passa en deixar anar la tecla amb un Release a 0 ms?',
              options: [
                'El so s’atura abruptament i pot produir un clic digital audible.',
                'El so continua infinitament.',
                'S’obre el filtre.',
                'S’activa el LFO.'
              ],
              correctIndex: 0,
              explanation:
                'Deixar almenys 5–15 ms de Release evita clics en tallar la forma d’ona.'
            }
          ]
        },
        {
          id: 'mus-u2-l4',
          number: '2.4',
          title: 'Síntesi FM (Modulació de Freqüència) i Wavetable',
          durationMinutes: 7,
          xpReward: 35,
          brief: {
            summary:
              'Mentre la síntesi subtractiva resta harmònics, la síntesi FM els GENERA fent que un oscil·lador (Modulador) moduli la freqüència d’un altre (Portador / Carrier) a velocitats audibles. Això crea bandes laterals metàl·liques, campanes i pianos elèctrics icònics. La síntesi Wavetable permet escanejar suaument entre múltiples formes d’ona emmagatzemades en taules.',
            keyConcepts: [
              {
                term: 'Carrier i Modulator (FM)',
                definition: 'El Carrier és el que escoltem directament; el Modulador altera ràpidament la freqüència del Carrier creant nous harmònics (o inharmònics segons la ràtio!).'
              },
              {
                term: 'Ràtios enters vs. decimals',
                definition: 'Una ràtio entera (1:1, 1:2, 1:3) produeix sons musicals i baixos definits; una ràtio no entera (1:1,414) produeix campanes metàl·liques i percussió.'
              }
            ],
            formulaOrExample: {
              label: 'Arquitectura FM mínima (2 operadors)',
              content: '[Modulador (Op 2)] ──(índex FM)──▶ [Carrier (Op 1)] ──▶ Sortida',
              isCode: false
            },
            commonPitfall: 'Pujar massa la profunditat de modulació FM sense controlar-la amb una envoltant converteix el so en soroll incontrolat per aliasing.'
          },
          exercises: [
            {
              id: 'mus-u2-l4-e1',
              type: 'multiple-choice',
              prompt: 'En síntesi FM, com s’aconsegueixen timbres metàl·lics com campanes tubulars o gongs a partir de dues ones sinusoidals?',
              options: [
                'Fent servir ràtios de freqüència no enteres (ex. 1 : 1,414 o 1 : 2,73) entre Modulador i Portador per generar parcials inharmònics.',
                'Aplicant un filtre passa-baixos a 100 Hz.',
                'Sincronitzant la ràtio estrictament a 1 : 1.',
                'Baixant la profunditat de bits a 24 bits.'
              ],
              correctIndex: 0,
              explanation:
                'Els parcials no múltiples de la fonamental imiten les vibracions complexes de plaques i campanes metàl·liques.'
            },
            {
              id: 'mus-u2-l4-e2',
              type: 'fill-blank',
              prompt: 'Identifica els dos rols bàsics en una parella d’operadors FM.',
              before: 'L’oscil·lador la sortida del qual s’envia a l’àudio final s’anomena Portador (Carrier), i el que n’altera la freqüència ràpidament s’anomena ',
              after: '.',
              choices: ['Modulador', 'Amplificador', 'Ressonador', 'Limitador'],
              correctChoice: 'Modulador',
              explanation:
                'Com més amplitud té el Modulador (controlat sovint per la seva pròpia envoltant), més harmònics apareixen.'
            },
            {
              id: 'mus-u2-l4-e3',
              type: 'multiple-choice',
              prompt: 'Quin avantatge característic aporta la síntesi Wavetable (taules d’ona) respecte a un oscil·lador analògic clàssic?',
              options: [
                'Permet interpolar contínuament (Posició de Wavetable) entre desenes de formes d’ona complexes al llarg del temps amb un LFO o envoltant.',
                'Només reprodueix gravacions de piano acústic sense modificar-les.',
                'Elimina la necessitat de tenir filtres o VCA.',
                'Funciona sense freqüència de mostreig.'
              ],
              correctIndex: 0,
              explanation:
                'El moviment al llarg de la taula crea evolucions tímbriques orgàniques o agressives impossibles amb una sola ona fixa.'
            },
            {
              id: 'mus-u2-l4-e4',
              type: 'matching',
              prompt: 'Emparella cada mètode de síntesi amb la seva idea central.',
              pairs: [
                { id: 'sy1', left: 'Subtractiva', right: 'Filtrar un oscil·lador ric en harmònics' },
                { id: 'sy2', left: 'Additiva', right: 'Sumar desenes d’ones sinusoidals individuals' },
                { id: 'sy3', left: 'FM (Modulació de freqüència)', right: 'Modular freqüència d’un operador amb un altre a ritme audible' },
                { id: 'sy4', left: 'Granular', right: 'Fragmentar un àudio en micrograns (10–100 ms)' }
              ],
              explanation:
                'Dominar múltiples paradigms et permet sintetitzar qualsevol textura sonora des de zero.'
            }
          ]
        }
      ]
    },
    {
      id: 'mus-u3',
      number: 3,
      title: 'Equalització, dinàmica i processament espacial',
      objective: 'Netejar conflictes espectrals, dominar tipologies de compressors i dissenyar la profunditat estèreo.',
      lessons: [
        {
          id: 'mus-u3-l1',
          number: '3.1',
          title: 'EQ paramètrica i emmascarament freqüencial',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'Quan dues pistes competeixen per la mateixa banda freqüencial, la més forta emmascara la més feble. L’equalització subtractiva neteja ressonàncies i obre espais complementaris per a cada instrument abans d’accentuar brillantor.',
            keyConcepts: [
              {
                term: 'Factor Q',
                definition: 'Q alt = tall estret quirúrgic; Q baix = corba ampla i musical.'
              },
              {
                term: 'HPF de neteja',
                definition: 'Eliminar subgreus inútils en veus, guitarres o plats (80–150 Hz) neteja automàticament el marge per al baix.'
              }
            ],
            formulaOrExample: {
              label: 'Paràmetres d’una banda paramètrica',
              content: 'Freqüència (Hz) · Guany (±dB) · Q (Amplada) · Tipus (Bell, Shelf, Pass-filter)',
              isCode: false
            },
            commonPitfall: 'Equalitzar una pista en "Solo" durant deu minuts: el que importa és com encaixa dins de tota la mescla.'
          },
          exercises: [
            {
              id: 'mus-u3-l1-e1',
              type: 'multiple-choice',
              prompt: 'Guitarra acústica i veu principal sonen confuses juntes cap als 300 Hz i 2,5 kHz. Quina estratègia d’EQ és més efectiva?',
              options: [
                'Aplicar HPF i fer retallades complementàries suaus donant prioritat a la veu en la seva zona d’intel·ligibilitat.',
                'Pujar +8 dB a 2,5 kHz en totes dues pistes.',
                'Tallar tots els aguts de la veu.',
                'Limitar la guitarra a -20 dB.'
              ],
              correctIndex: 0,
              explanation:
                'Tallar en una pista allò que prioritza l’altra resol l’emmascarament.'
            },
            {
              id: 'mus-u3-l1-e2',
              type: 'fill-blank',
              prompt: 'Tria el valor de Q per eliminar una ressonància puntual.',
              before: 'Per a un tall quirúrgic molt estret a una freqüència concreta, utilitzem un factor Q ',
              after: ' (p. ex. Q = 8 a 12).',
              choices: ['alt', 'baix', 'negatiu', 'nul'],
              correctChoice: 'alt',
              explanation:
                'Un factor Q elevat limita l’afectació a un marge mínim.'
            },
            {
              id: 'mus-u3-l1-e3',
              type: 'multiple-choice',
              prompt: 'Quin filtre apuja o abaixa una plataforma sencera des d’una freqüència fins a l’extrem de l’espectre?',
              options: ['Filtre Shelving (High/Low-Shelf)', 'Filtre Notch', 'Passa-banda', 'Compressor multibanda'],
              correctIndex: 0,
              explanation:
                'Ideal per afegir aire (+1,5 dB High-Shelf a 10 kHz) o cos.'
            },
            {
              id: 'mus-u3-l1-e4',
              type: 'matching',
              prompt: 'Associa cada problema freqüencial amb l’ajust habitual.',
              pairs: [
                { id: 'eq1', left: 'Soroll de peu de micro (35 Hz)', right: 'High-Pass Filter a 90 Hz' },
                { id: 'eq2', left: 'Veu amb so de "caixa"', right: 'Retallada suau Bell cap a 350–500 Hz' },
                { id: 'eq3', left: 'Manca d’aire i brillantor', right: 'High-Shelf suau per sobre de 10 kHz' },
                { id: 'eq4', left: 'Sibilància agressiva ("s")', right: 'De-esser o EQ dinàmica a 6–8 kHz' }
              ],
              explanation:
                'L’EQ dinàmica només atenua quan la sibilància supera un llindar, mantenint la naturalitat.'
            }
          ]
        },
        {
          id: 'mus-u3-l2',
          number: '3.2',
          title: 'Compressió: Threshold, Ratio, Attack i tipologies (VCA/FET/Opto)',
          durationMinutes: 7,
          xpReward: 30,
          brief: {
            summary:
              'Un compressor controla el rang dinàmic reduint el guany quan el senyal supera el Threshold en funció de la Ratio. L’Attack determina si deixem passar el transitori inicial (Attack lent) o l’aixafem (Attack ràpid). Segons el circuit, un Opto (LA-2A) és suau i musical per a veus; un FET (1176) és ultraràpid i agressiu; i un VCA és precís per a bateries i busos.',
            keyConcepts: [
              {
                term: 'Compressió paral·lela (New York)',
                definition: 'Barrejar una còpia molt comprimida amb la pista seca conserva tots els transitoris naturals mentre afegeix densitat i cos.'
              },
              {
                term: 'Sidechain',
                definition: 'Disparar el compressor d’un baix o pad amb el senyal del bombo per netejar l’impacte rítmic.'
              }
            ],
            formulaOrExample: {
              label: 'Càlcul de reducció (Ratio 4:1)',
              content: 'Threshold = -20 dB · Entrada = -12 dB (+8 dB sobre llindar) → Sortida = -20 + 8/4 = -18 dB',
              isCode: false
            },
            commonPitfall: 'Comprimir una pista 15 dB amb un sol compressor ràpid aixafa la vida musical; sovint dos compressors en sèrie fent 3 dB cadascun sonen molt més naturals.'
          },
          exercises: [
            {
              id: 'mus-u3-l2-e1',
              type: 'multiple-choice',
              prompt: 'Vols conservar el cop inicial (transitori) d’una caixa de bateria mentre comprimeixes el cos posterior. Com ajustes l’Attack?',
              options: [
                'Attack lent (15–30 ms) perquè el transitori passi intacte abans que el compressor actuï.',
                'Attack instantani (0,1 ms).',
                'Ratio 1:1.',
                'Threshold a +10 dBFS.'
              ],
              correctIndex: 0,
              explanation:
                'Un Attack massa ràpid elimina el punch de la bateria.'
            },
            {
              id: 'mus-u3-l2-e2',
              type: 'fill-blank',
              prompt: 'Calcula el nivell de sortida d’un compressor.',
              before: 'Amb Threshold a -10 dB i Ratio 2:1, si entra un pic a -4 dB, sortirà a ',
              after: ' dB.',
              choices: ['-7', '-4', '-10', '-2'],
              correctChoice: '-7',
              explanation:
                '6 dB d’excés / 2 = 3 dB → -10 + 3 = -7 dB.'
            },
            {
              id: 'mus-u3-l2-e3',
              type: 'matching',
              prompt: 'Relaciona cada topologia clàssica de compressor amb la seva fortalesa.',
              pairs: [
                { id: 'cp1', left: 'Opto (òptic)', right: 'Resposta suau i natural ideal per a veus i baixos' },
                { id: 'cp2', left: 'FET (transistor)', right: 'Atac ultraràpid amb caràcter agressiu (caixes, veus rock)' },
                { id: 'cp3', left: 'VCA', right: 'Precisió neta i "glue" per al bus de bateria o mescla' },
                { id: 'cp4', left: 'Variable-Mu (vàlvules)', right: 'Corba molt progressiva i calidesa harmònica en màster' }
              ],
              explanation:
                'Conèixer les famílies de compressors accelera la tria d’eina adequada.'
            },
            {
              id: 'mus-u3-l2-e4',
              type: 'token-builder',
              prompt: 'Ordena el procediment recomanat per ajustar un compressor en una veu.',
              instruction: 'Construeix els passos.',
              tokens: [
                'Baixar Threshold fins veure reducció de guany',
                'Ajustar Ratio (3:1 o 4:1)',
                'Afinar Attack i Release al fraseig',
                'Compensar amb Make-up Gain'
              ],
              correctSequence: [
                'Baixar Threshold fins veure reducció de guany',
                'Ajustar Ratio (3:1 o 4:1)',
                'Afinar Attack i Release al fraseig',
                'Compensar amb Make-up Gain'
              ],
              separator: ' → ',
              explanation:
                'Compensar al final garanteix una comparació justa amb bypass.'
            }
          ]
        },
        {
          id: 'mus-u3-l3',
          number: '3.3',
          title: 'Reverberació, delay i profunditat tridimensional',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'La panoràmica col·loca els elements d’esquerra a dreta; la reverberació, el retard (Delay) i l’atenuació d’aguts construeixen l’eix de profunditat. Treballar amb enviaments auxiliars (Sends 100% Wet) unifica tots els instruments dins d’un mateix espai acústic i permet equalitzar el retorn de reverb.',
            keyConcepts: [
              {
                term: 'Pre-delay',
                definition: 'Retardar 15–40 ms l’arrencada de la reverb manté la veu seca davant i intel·ligible.'
              },
              {
                term: 'Retorn de reverb net (Abbey Road)',
                definition: 'Passa-alts a ~500 Hz i passa-baixos a ~6–8 kHz al canal de reverb eviten fang als greus i sibilàncies.'
              }
            ],
            formulaOrExample: {
              label: 'Temps de Delay al tempo',
              content: 'Negra (ms) = 60.000 / BPM  (120 BPM → 500 ms · corxera = 250 ms)',
              isCode: false
            },
            commonPitfall: 'Deixar les cues de reverb amb tots els subgreus intactes converteix una mescla rítmica en una boira confusa.'
          },
          exercises: [
            {
              id: 'mus-u3-l3-e1',
              type: 'multiple-choice',
              prompt: 'Per què inserim la reverb en un canal auxiliar (Send/Return) al 100% Wet en lloc d’inserir-la individualment en 15 pistes?',
              options: [
                'Situa les pistes dins d’un mateix espai coherent, estalvia CPU i permet equalitzar o comprimir la cua de reverb per separat.',
                'Perquè les reverbs només funcionen en mono en insert.',
                'Per augmentar el sample rate.',
                'Per esborrar la pista seca.'
              ],
              correctIndex: 0,
              explanation:
                'A més, permet enviar-hi cada pista amb un nivell diferent per simular distàncies distintes.'
            },
            {
              id: 'mus-u3-l3-e2',
              type: 'fill-blank',
              prompt: 'Calcula el temps de Delay d’una negra a 120 BPM.',
              before: 'A un tempo de 120 BPM, cada negra dura exactament ',
              after: ' mil·lisegons.',
              choices: ['500', '250', '1000', '120'],
              correctChoice: '500',
              explanation:
                '60.000 / 120 = 500 ms.'
            },
            {
              id: 'mus-u3-l3-e3',
              type: 'multiple-choice',
              prompt: 'Per a què serveix un Pre-delay de 30 ms a la reverberació d’una veu principal?',
              options: [
                'Separa temporalment la veu seca de les reflexions de la sala, conservant presència frontal i dicció clara.',
                'Fa la veu més greu.',
                'Converteix la reverb en mono.',
                'Abaixa el volum del bombo.'
              ],
              correctIndex: 0,
              explanation:
                'L’oïda interpreta un pre-delay moderat com un intèrpret proper dins una sala gran.'
            },
            {
              id: 'mus-u3-l3-e4',
              type: 'matching',
              prompt: 'Associa cada tècnica espacial amb la seva sensació psicoacústica.',
              pairs: [
                { id: 'es1', left: 'Panoramització LCR', right: 'Situació nítida a esquerra, centre o dreta' },
                { id: 'es2', left: 'Pre-delay llarg + Reverb', right: 'Font propera dins d’una sala àmplia' },
                { id: 'es3', left: 'Slapback Delay (80–120 ms)', right: 'Profunditat rítmica sense cua llarga' },
                { id: 'es4', left: 'Subgreus estrictes en Mono', right: 'Solidesa i absència de cancel·lació' }
              ],
              explanation:
                'Combinar amplitud, altura i profunditat dóna tridimensionalitat real.'
            }
          ]
        },
        {
          id: 'mus-u3-l4',
          number: '3.4',
          title: 'Imatge estèreo i processament Mid-Side (M/S)',
          durationMinutes: 6,
          xpReward: 35,
          brief: {
            summary:
              'Un senyal estèreo (L/R) es pot transformar matemàticament en Mid (tot allò idèntic a banda i banda: veu, bombo, baix, caixa) i Side (tot allò diferent entre L i R: reverbs, guitarres obertes, cors). L’equalització M/S permet retallar subgreus al Side (deixant els greus 100% centrats) i donar aire als aguts només al Side sense tocar la veu central.',
            keyConcepts: [
              {
                term: 'Neteja de greus en Side',
                definition: 'Aplicar un filtre passa-alts fins a 100–130 Hz al canal Side garanteix un centre monolític i evita problemes en vinil o clubs.'
              },
              {
                term: 'Correlació de fase (+1 a -1)',
                definition: 'Valors entre +0,5 i +1 indiquen bona compatibilitat mono; valors negatius (< 0) avisen que en sumar a mono hi haurà cancel·lacions severes.'
              }
            ],
            formulaOrExample: {
              label: 'Matriu M/S',
              content: 'Mid = (L + R) / 2  ·  Side = (L - R) / 2',
              isCode: false
            },
            commonPitfall: 'Eixamplar artificialment una pista mono amb efectes d’ampliació estèreo basats en retards curts (Efecte Haas) sense comprovar en mono: pot desaparèixer la meitat del timbre.'
          },
          exercises: [
            {
              id: 'mus-u3-l4-e1',
              type: 'multiple-choice',
              prompt: 'Què s’aconsegueix aplicant un High-Pass Filter a 120 Hz únicament sobre el canal Side d’un bus màster?',
              options: [
                'S’eliminen les diferències de fase en subgreus dels extrems, centrant el bombo i el baix al Mid amb molta més contundència i compatibilitat mono.',
                'S’eliminen tots els greus de la cançó sencera.',
                'La veu principal passa a sonar només per l’altaveu esquerre.',
                'Es duplica la quantitat de reverberació.'
              ],
              correctIndex: 0,
              explanation:
                'El centre (Mid) conserva els greus intactes mentre els laterals (Side) queden nets de fang.'
            },
            {
              id: 'mus-u3-l4-e2',
              type: 'fill-blank',
              prompt: 'Completa el càlcul del component central (Mid) a partir dels canals L i R.',
              before: 'En una matriu Mid-Side, la informació central (Mid) s’obté mitjançant la ',
              after: ' dels canals Esquerre i Dret (L + R).',
              choices: ['suma', 'resta', 'multiplicació', 'inversió'],
              correctChoice: 'suma',
              explanation:
                'Allò que és igual a L i R se suma al Mid; allò que difereix s’aïlla al Side (L - R).'
            },
            {
              id: 'mus-u3-l4-e3',
              type: 'multiple-choice',
              prompt: 'Què indica un mesurador de correlació de fase que marca valors constants per sota de 0 (cap a -1) durant un passatge?',
              options: [
                'Hi ha un desfasament sever entre L i R; si la mescla s’escolta en mono (altaveu Bluetooth, club o mòbil), aquests elements s’anul·laran.',
                'La mescla té una amplitud estèreo perfecta i segura.',
                'El volum supera els 0 dBFS.',
                'La cançó està gravada a 96 kHz.'
              ],
              correctIndex: 0,
              explanation:
                'Un valor de correlació negatiu significa cancel·lació destructiva quan L i R se sumen.'
            },
            {
              id: 'mus-u3-l4-e4',
              type: 'multiple-choice',
              prompt: 'Per què utilitzar un High-Shelf suau de +1 dB a 12 kHz només al canal Side ajuda a obrir una mescla densa?',
              options: [
                'Afegeix amplitud i aire als plats i reverbs laterals sense tornar estrident ni sibilant la veu situada al centre (Mid).',
                'Abaixa el volum del baix.',
                'Comprimeix la caixa.',
                'Transforma tota la mescla a mono.'
              ],
              correctIndex: 0,
              explanation:
                'És un recurs clàssic de masterització per donar sensació de tridimensionalitat.'
            }
          ]
        }
      ]
    },
    {
      id: 'mus-u4',
      number: 4,
      title: 'Acústica de sala, microfonia i masterització',
      objective: 'Optimitzar l’espai físic, capturar fonts en estèreo i lliurar màsters professionals.',
      lessons: [
        {
          id: 'mus-u4-l1',
          number: '4.1',
          title: 'Acústica de sala: modes propis, reflexions i tractament',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'Els millors monitors d’estudi menteixen si la sala té reflexions primerenques i ones estacionàries (modes propis). En una habitació petita, les freqüències greus reboten entre parets paral·leles creant pics i valls de ±15 dB. L’espuma prima només absorbeix aguts; controlar greus exigeix trampes de greus gruixudes (llana mineral) a les cantonades.',
            keyConcepts: [
              {
                term: 'Reflexions primerenques (RFZ)',
                definition: 'Punts de rebot directe entre monitors i oïdes (parets laterals i sostre): produïen filtre pinta i s’han de tractar amb panells absorbents gruixuts.'
              },
              {
                term: 'Triangle equilàter d’escolta',
                definition: 'La distància entre monitors ha de ser igual a la distància de cada monitor fins al cap de l’enginyer, a l’alçada de les oïdes.'
              }
            ],
            formulaOrExample: {
              label: 'Regla del 38% (posició d’escolta)',
              content: 'Situar la taula al ~38% de la llargada de la sala minimitza els nuls de modes greus',
              isCode: false
            },
            commonPitfall: 'Folrar tota l’habitació amb espuma piramidal prima de 3 cm: mata els aguts deixant la sala totalment desequilibrada i amb greus boirosos.'
          },
          exercises: [
            {
              id: 'mus-u4-l1-e1',
              type: 'multiple-choice',
              prompt: 'Per què enganxar espuma prima de 3 cm a totes les parets d’un home studio empitjora sovint el criteri de mescla?',
              options: [
                'Només absorbeix freqüències agudes (>2 kHz), deixant els greus i medis-greus intactes rebotant i fent la sala sorda d’aguts i bombada de greus.',
                'Perquè l’espuma amplifica el so de la veu en +10 dB.',
                'Perquè bloqueja el senyal MIDI.',
                'Perquè elimina només els 40 Hz.'
              ],
              correctIndex: 0,
              explanation:
                'L’absorció eficaç en baixes freqüències requereix densitat, gruix (≥10–30 cm) i separació de la paret.'
            },
            {
              id: 'mus-u4-l1-e2',
              type: 'fill-blank',
              prompt: 'Indica on s’acumula la màxima pressió de totes les ones estacionàries greus d’una habitació.',
              before: 'Per això les trampes de greus (bass traps) s’instal·len prioritàriament a les ',
              after: ' de la sala (unions de parets i sostre).',
              choices: ['cantonades', 'finestres', 'taules', 'portes'],
              correctChoice: 'cantonades',
              explanation:
                'Tots els modes axials, tangencials i oblics tenen un antinod de màxima pressió a les cantonades.'
            },
            {
              id: 'mus-u4-l1-e3',
              type: 'multiple-choice',
              prompt: 'Quina geometria bàsica han de formar els dos monitors d’estudi respecte a la posició del cap de l’oient?',
              options: [
                'Un triangle equilàter (mateixa distància entre monitors que de cada monitor a l’oient) apuntant lleugerament darrere les orelles.',
                'Enganxats junts al centre darrere el monitor de vídeo.',
                'Un davant i un darrere.',
                'Separats quatre metres enganxats a les cantonades.'
              ],
              correctIndex: 0,
              explanation:
                'El triangle equilàter garanteix una imatge fantasma central precisa i un camp estèreo coherent.'
            },
            {
              id: 'mus-u4-l1-e4',
              type: 'matching',
              prompt: 'Relaciona cada element acústic amb la seva funció.',
              pairs: [
                { id: 'ac1', left: 'Trampa de greus (cantonada)', right: 'Esmortir modes propis i decaïment greu' },
                { id: 'ac2', left: 'Panell absorbent lateral', right: 'Suprimir reflexions primerenques (filtre pinta)' },
                { id: 'ac3', left: 'Difusor QRD posterior', right: 'Dispersar energia sense matar la sensació de sala' },
                { id: 'ac4', left: 'Desacoblament dels monitors', right: 'Evitar vibracions transmeses a la taula' }
              ],
              explanation:
                'Combinar absorció estratègica i difusió manté una sala viva però precisa.'
            }
          ]
        },
        {
          id: 'mus-u4-l2',
          number: '4.2',
          title: 'Microfonia i tècniques de gravació estèreo (XY, ORTF, A/B)',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'Capturar un instrument acústic o un conjunt en estèreo demana evitar problemes de fase. La tècnica coincident XY (dos cardioides a 90° amb càpsules juntes) té zero diferència temporal i compatibilitat mono perfecta; ORTF (17 cm a 110°) imita la distància i angle de les orelles humanes per aconseguir un estèreo molt natural.',
            keyConcepts: [
              {
                term: 'Regla 3:1 en multimicrofonia',
                definition: 'Si graves dues fonts amb dos micros propers, la distància entre micros ha de ser almenys 3 vegades la distància de cada micro a la seva font per evitar cancel·lació de fase.'
              },
              {
                term: 'Parell espaiat (A/B) vs. Coincident (XY)',
                definition: 'A/B dóna gran amplitud per diferència temporal (ITD), però pot patir en mono; XY es basa en diferència d’intensitat (ILD) i és segur en mono.'
              }
            ],
            formulaOrExample: {
              label: 'Configuració ORTF estàndard',
              content: '2 micròfons cardioides separats 17 cm · Angle obert a 110°',
              isCode: false
            },
            commonPitfall: 'Gravar una guitarra acústica amb dos micròfons separats arbitràriament sense comprovar la fase: sona metàl·lica (filtre pinta) en sumar canals.'
          },
          exercises: [
            {
              id: 'mus-u4-l2-e1',
              type: 'multiple-choice',
              prompt: 'Quina tècnica estèreo garanteix la màxima compatibilitat mono absoluta perquè totes dues càpsules estan pràcticament al mateix punt físic (zero retard temporal)?',
              options: ['XY (parell coincident a 90°)', 'A/B espaiat a 1,5 metres', 'Decca Tree', 'ORTF a 40 cm'],
              correctIndex: 0,
              explanation:
                'En estar les càpsules superposades al mateix eix vertical, l’ona arriba a tots dos micros alhora sense desfasaments.'
            },
            {
              id: 'mus-u4-l2-e2',
              type: 'fill-blank',
              prompt: 'Completa la regla pràctica per minimitzar la diafonia i el filtre pinta amb diversos micròfons.',
              before: 'Segons la regla ',
              after: ', la distància entre dos micròfons ha de ser almenys tres vegades la distància de cada micròfon a la seva font.',
              choices: ['3:1', '1:1', '10:1', '2:5'],
              correctChoice: '3:1',
              explanation:
                'Si el micro A és a 20 cm de la guitarra, el micro B de la veu ha d’estar com a mínim a 60 cm del micro A.'
            },
            {
              id: 'mus-u4-l2-e3',
              type: 'matching',
              prompt: 'Relaciona cada patró polar amb el seu comportament direccional.',
              pairs: [
                { id: 'pt1', left: 'Cardioide', right: 'Capta pel davant i rebutja el so a 180° (darrere)' },
                { id: 'pt2', left: 'Omnidireccional', right: 'Capta 360° per igual sense efecte de proximitat' },
                { id: 'pt3', left: 'Figura de 8 (Bidireccional)', right: 'Capta davant/darrere amb rebuig total als costats (90°)' },
                { id: 'pt4', left: 'Efecte de proximitat', right: 'Reforç de greus en apropar-se a un micro direccional' }
              ],
              explanation:
                'Un micro figura de 8 orientat a 90° cap a una font no desitjada l’anul·la gairebé per complet!'
            },
            {
              id: 'mus-u4-l2-e4',
              type: 'multiple-choice',
              prompt: 'Quines dimensions defineixen el sistema estèreo ORTF de la ràdio francesa?',
              options: [
                'Dos cardioides separats 17 cm i oberts en un angle de 110°.',
                'Dos omnidireccionals separats 3 metres.',
                'Un cardioide i una figura de 8 formant una T.',
                'Dos micròfons dinàmics enganxats en paral·lel.'
              ],
              correctIndex: 0,
              explanation:
                'ORTF combina informació d’intensitat i retard temporal natural equivalent al cap humà.'
            }
          ]
        },
        {
          id: 'mus-u4-l3',
          number: '4.3',
          title: 'Cadena de masterització i estàndards de streaming',
          durationMinutes: 7,
          xpReward: 35,
          brief: {
            summary:
              'La masterització és el darrer control de qualitat tècnic i estètic: equilibra la resposta tonal global amb referències professionals, controla dinàmica suau ("glue"), maximitza la sonoritat sense destruir els transitoris i assegura el compliment de True Peak (≤ -1,0 dBTP) perquè els còdecs AAC/Ogg/MP3 de Spotify o Apple Music no clipin.',
            keyConcepts: [
              {
                term: 'Per què -1,0 dBTP?',
                definition: 'La compressió amb pèrdues (MP3/AAC) altera lleugerament la fase dels harmònics i pot generar pics superiors a 0 dBFS si el sostre està a -0,1 dB.'
              },
              {
                term: 'Referenciació A/B',
                definition: 'Comparar constantment amb 2–3 temes comercials del mateix gènere igualats en LUFS evita desviacions tonals.'
              }
            ],
            formulaOrExample: {
              label: 'Cadena clàssica de masterització',
              content: 'EQ correctiva M/S → Compressor suau (1–2 dB) → Saturació subtil → EQ tonal → Limitador True Peak (-1 dBTP)',
              isCode: false
            },
            commonPitfall: 'Aixafar el limitador fins a -6 LUFS creient que sonarà més fort a Spotify: la plataforma l’abaixarà a -14 LUFS i quedarà sense dinàmica davant d’un màster dinàmic a -9/-11 LUFS.'
          },
          exercises: [
            {
              id: 'mus-u4-l3-e1',
              type: 'multiple-choice',
              prompt: 'Per què deixem un sostre (Ceiling) de -1,0 dBTP al limitador final en preparar un màster per a plataformes digitals?',
              options: [
                'Per evitar pics inter-sample i distorsions quan el senyal es converteixi a formats comprimits com AAC, Vorbis o MP3.',
                'Perquè els altaveus no reprodueixen res per sobre de -1 dB.',
                'Per baixar els LUFS a -20.',
                'Per activar l’efecte Haas.'
              ],
              correctIndex: 0,
              explanation:
                'La codificació lossy reconstrueix pics més alts; -1 dBTP protegeix la netedat de l’àudio.'
            },
            {
              id: 'mus-u4-l3-e2',
              type: 'fill-blank',
              prompt: 'Completa el fenomen pel qual la normalització de streaming penalitza la sobrecompressió extrema.',
              before: 'Si un tema està a -6 LUFS i la plataforma normalitza a -14 LUFS, el reproductor li aplicarà una reducció automàtica de ',
              after: ' dB.',
              choices: ['-8', '+8', '0', '-2'],
              correctChoice: '-8',
              explanation:
                'Passar de -6 a -14 implica abaixar 8 dB el tema sencer, deixant-lo aixafat i amb menys impacte de transitoris.'
            },
            {
              id: 'mus-u4-l3-e3',
              type: 'token-builder',
              prompt: 'Ordena una cadena de masterització lògica des de la correcció fins a l’entrega.',
              instruction: 'Col·loca els processos en ordre.',
              tokens: [
                'EQ correctiva / neteja M/S',
                'Compressió suau de cohesió',
                'EQ tonal de color',
                'Limitador True Peak (-1,0 dBTP)',
                'Dithering si s’exporta a 16 bits'
              ],
              correctSequence: [
                'EQ correctiva / neteja M/S',
                'Compressió suau de cohesió',
                'EQ tonal de color',
                'Limitador True Peak (-1,0 dBTP)',
                'Dithering si s’exporta a 16 bits'
              ],
              separator: ' → ',
              explanation:
                'El limitador sempre precedeix el dither final (o el mateix limitador el porta integrat al final).'
            },
            {
              id: 'mus-u4-l3-e4',
              type: 'multiple-choice',
              prompt: 'Quin avantatge té fer servir un tema de referència (Reference Track) igualat en sonoritat dins la sessió de masterització?',
              options: [
                'Recalibra l’oïda en segons per detectar si et faltava subgreu, sobraven 3 kHz o el tema estava massa fosc respecte a estàndards professionals.',
                'Copia automàticament la melodia de la referència.',
                'Permet saltar-se el limitador.',
                'Redueix el pes de l’arxiu WAV.'
              ],
              correctIndex: 0,
              explanation:
                'L’oïda s’adapta molt de pressa als defectes d’una mescla; la referència restaura la perspectiva objectiva.'
            }
          ]
        },
        {
          id: 'mus-u4-l4',
          number: '4.4',
          title: 'Exportació de stems, arxiu i control de qualitat final',
          durationMinutes: 6,
          xpReward: 40,
          brief: {
            summary:
              'Un projecte professional no acaba en un sol MP3. L’entrega rigorosa inclou el màster principal WAV (24 bits / 44,1 o 48 kHz), versions alternatives (Instrumental, Acapella, TV/Show Mix) i stems agrupats (Drums, Bass, Music, Vocals) que sumats a 0 dB reconstrueixen exactament la mescla final.',
            keyConcepts: [
              {
                term: 'Prova de nul·litat (Null Test)',
                definition: 'Sumar els stems exportats contra el Bounce principal invertint la fase d’un d’ells ha de donar silenci absolut (-∞ dBFS) si no hi ha procés no lineal al màster.'
              },
              {
                term: 'Metadades i codis ISRC',
                definition: 'Identificador únic mundial de gravació per a drets d’autor i distribució digital.'
              }
            ],
            formulaOrExample: {
              label: 'Paquet d’entrega estàndard',
              content: 'Master 24-bit WAV + 16-bit WAV (dither) + Instrumental + Acapella + Stems sincronitzats',
              isCode: false
            },
            commonPitfall: 'Exportar stems passant-los per un compressor/limitador al bus màster: quan se sumen de nou tots junts, el compressor reacciona diferent i no quadren amb el màster original.'
          },
          exercises: [
            {
              id: 'mus-u4-l4-e1',
              type: 'multiple-choice',
              prompt: 'Què comprova la "Prova de nul·litat" (Null Test) en invertir la fase d’una còpia d’àudio respecte a l’original?',
              options: [
                'Que tots dos arxius són matemàticament idèntics bit a bit si el resultat de la suma és silenci absolut (-∞ dBFS).',
                'Que l’arxiu té suficient volum per a ràdio.',
                'Que la reverb és estèreo.',
                'Que el tempo està ben quantitzat.'
              ],
              correctIndex: 0,
              explanation:
                'És el mètode científic per verificar renders, plugins o sumes de stems.'
            },
            {
              id: 'mus-u4-l4-e2',
              type: 'fill-blank',
              prompt: 'Identifica els subgrups exportats sincronitzats que permeten fer remescles o directes.',
              before: 'Agrupar i exportar per separat Bateria, Baix, Instruments i Veus des del compàs 1 s’anomena exportar ',
              after: '.',
              choices: ['stems', 'samples', 'presets', 'loops'],
              correctChoice: 'stems',
              explanation:
                'Els stems mantenen el mateix punt d’inici i tots els efectes d’espai de cada grup.'
            },
            {
              id: 'mus-u4-l4-e3',
              type: 'multiple-choice',
              prompt: 'Per què cal deixar un petit marge (ex. 50–100 ms de silenci al principi i tota la cua de reverb al final) en exportar un màster?',
              options: [
                'Per evitar que reproductors o còdecs tallin el primer transitori d’atac i que la cua de reverberació final s’esvaeixi de manera natural.',
                'Per complir un requisit de 10 minuts mínims.',
                'Per baixar els LUFS.',
                'Per eliminar el dithering.'
              ],
              correctIndex: 0,
              explanation:
                'Tallar un bombo al sample 0 pot provocar un clic en alguns reproductors.'
            },
            {
              id: 'mus-u4-l4-e4',
              type: 'matching',
              prompt: 'Relaciona cada format o versió d’entrega amb el seu ús real.',
              pairs: [
                { id: 'ex1', left: 'WAV 24 bits (sense pèrdues)', right: 'Arxiu mestre d’estudi i distribució' },
                { id: 'ex2', left: 'Instrumental / Show Mix', right: 'Actuacions en directe i sincronitzacions audiovisuals' },
                { id: 'ex3', left: 'Stems agrupats', right: 'Remescles, cinema/publicitat i directe flexible' },
                { id: 'ex4', left: 'MP3 320 kbps / AAC', right: 'Maquetes lleugeres per compartir per missatgeria' }
              ],
              explanation:
                'Lliurar el paquet complet reflecteix rigor professional.'
            }
          ]
        }
      ]
    }
  ]
};
