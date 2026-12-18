import { Course } from '../../types/curriculum';

export const catalaCourse: Course = {
  id: 'catala-a1',
  code: 'FIL-101',
  title: 'Català A1 Complet: Fonètica, Morfosintaxi i Ús Real',
  subtitle: 'Domini integral del nivell inicial amb precisió normativa i comunicativa',
  department: 'Departament de Filologia Catalana',
  area: 'Llengua i Cultura',
  ects: 9,
  level: 'Inicial A1–A1+ · Grau',
  accentColor: '#1D4ED8',
  description:
    'Curs universitari exhaustiu de català inicial (A1 consolidat) basat en la Gramàtica de l’Institut d’Estudis Catalans. Incorpora fonètica vocàlica i consonàntica, apostrofació, contraccions, conjugació present i passada, pronoms forts i introducció als febles, connectors discursius i expressió quotidiana i acadèmica.',
  learningOutcomes: [
    'Distribuir correctament les vuit vocals, la vocal neutra i les sibilants sordes/sonores del català estàndard.',
    'Aplicar sense excepcions l’apostrofació d’articles i pronoms, les contraccions preposicionals i les grafies de la essa.',
    'Conjugar verbs regulars, incoatius i irregulars bàsics en present, passat perifràstic, imperfet i perífrasis d’obligació/futur.',
    'Produir textos breus i diàlegs funcionals fent servir pronoms bàsics (en, hi, ho), quantificadors i fórmules de cortesia.'
  ],
  bibliography: [
    'Institut d’Estudis Catalans (2016). Gramàtica de la llengua catalana (GIEC). IEC.',
    'Institut d’Estudis Catalans (2017). Ortografia catalana. IEC.',
    'Badia, J., & Brugarolas, N. (2019). Nou curs de català A1–A2. Publicacions de l’Abadia de Montserrat.',
    'Solà, J. (2002). Gramàtica del català contemporani. Empúries.'
  ],
  glossary: [
    {
      term: 'Vocal neutra [ə]',
      unitNumber: 1,
      definition: 'So central relaxat on conflueixen a i e en posició àtona (català oriental), com a "casa" [ˈkazə] o "pare" [ˈpaɾə].',
      referenceFormula: 'A / E àtones → [ə]'
    },
    {
      term: 'Essa sorda vs. Essa sonora',
      unitNumber: 1,
      definition: 'Entre vocals, -ss- i c/ç representen [s] sorda (passar, plaça), mentre que -s- simple i z representen [z] sonora (casa, zebra).',
      referenceFormula: 'V + ss/ç + V → [s] · V + s + V → [z]'
    },
    {
      term: 'Apostrofació femenina',
      unitNumber: 1,
      definition: 'L’article "la" s’apostrofa (l’) davant vocal o h muda, però manté "la" sencera davant "i" o "u" àtones (la universitat, la història).',
      referenceFormula: 'la + vocal → l’ (excepció: la + i/u àtones → la)'
    },
    {
      term: 'Contracció preposicional',
      unitNumber: 2,
      definition: 'Fusió obligatòria de a, de, per amb els articles masculins el / els quan no porten apòstrof.',
      referenceFormula: 'a + el = al · de + el = del · per + el = pel'
    },
    {
      term: 'Passat perifràstic vs. Imperfet',
      unitNumber: 3,
      definition: 'El passat perifràstic (vaig cantar) expressa accions acabades puntuals; l’imperfet (cantava) descriu hàbits o escenaris en curs.',
      referenceFormula: 'Ahir vaig anar al campus (puntual) · Abans anava en tren (hàbit)'
    },
    {
      term: 'Pronoms en i hi',
      unitNumber: 4,
      definition: '"En" substitueix complements introduïts per "de" o quantitats indeterminades; "hi" substitueix complements de lloc (sense "de") i altres preposicions.',
      referenceFormula: 'Tens pa? Sí, en tinc dos · Vas a Girona? Sí, hi vaig demà'
    }
  ],
  units: [
    {
      id: 'cat-u1',
      number: 1,
      title: 'Fonètica, ortografia bàsica i presentació',
      objective: 'Dominar els sons vocàlics i consonàntics, l’apostrofació i l’ús de ser, estar i haver-hi.',
      lessons: [
        {
          id: 'cat-u1-l1',
          number: '1.1',
          title: 'Sistema vocàlic i salutacions formals/informals',
          durationMinutes: 6,
          xpReward: 20,
          brief: {
            summary:
              'El català té vuit sons vocàlics i distingeix obertura en e i o (è/é, ò/ó). En síl·laba àtona del català oriental, a i e es pronuncien com a vocal neutra [ə], mentre que o i u es redueixen a [u]. Aquesta reducció vocàlica explica per què cal conèixer els derivats tònics d’una paraula per saber com s’escriu.',
            keyConcepts: [
              {
                term: 'Prova del derivat tònic',
                definition: 'Per saber si "p_tita" porta e o a, busquem "petit" vs. "pedra/pedrera" o "sabata/sabater": el so tònic revela la lletra.'
              },
              {
                term: 'Registres de cortesia',
                definition: 'Formal (vostè): "Bon dia, com està?", "Benvolgut professor". Informal (tu): "Hola, què tal?", "Fins ara!".'
              }
            ],
            formulaOrExample: {
              label: 'Exemples de vocal neutra [ə]',
              content: 'c[a]s[ə] (casa) · p[ə]r[e]t (paret) · m[ə]t[í] (matí)',
              isCode: false
            },
            commonPitfall: 'Confondre les terminacions femenines -a (singular: la casa) amb -es (plural: les cases), ja que en tots dos casos es pronuncia [ə].'
          },
          exercises: [
            {
              id: 'cat-u1-l1-e1',
              type: 'multiple-choice',
              prompt: 'Quina d’aquestes salutacions és la més adequada per dirigir-se a una professora universitària en un correu?',
              options: [
                'Benvolguda professora, li escric per consultar un dubte del temari.',
                'Ei tia, passa’m els apunts del curs!',
                'Bona tarda, què tal tot col·lega?',
                'Escolta, vull parlar amb tu ara.'
              ],
              correctIndex: 0,
              explanation:
                'En el registre formal fem servir "Benvolgut/Benvolguda" i el tractament de vostè ("li escric").'
            },
            {
              id: 'cat-u1-l1-e2',
              type: 'matching',
              prompt: 'Relaciona cada expressió catalana amb la situació comunicativa corresponent.',
              pairs: [
                { id: 'c1', left: 'Molt de gust', right: 'Quan coneixes algú per primera vegada' },
                { id: 'c2', left: 'Fins demà!', right: 'Comiat fins a l’endemà' },
                { id: 'c3', left: 'Perdoni, em pot ajudar?', right: 'Petició formal a un desconegut' },
                { id: 'c4', left: 'De res, un plaer', right: 'Resposta a un agraïment' }
              ],
              explanation:
                'Aquestes fórmules fixes permeten obrir i tancar interaccions amb naturalitat.'
            },
            {
              id: 'cat-u1-l1-e3',
              type: 'fill-blank',
              prompt: 'Completa la presentació bàsica indicant procedència.',
              before: 'Bon dia! Em dic Marta, ',
              after: ' de Girona i estudio biologia a Barcelona.',
              choices: ['sóc', 'estic', 'tinc', 'faig'],
              correctChoice: 'sóc',
              explanation:
                'Amb l’origen i la procedència s’utilitza sempre el verb "ser" (soc / sóc de Girona).'
            },
            {
              id: 'cat-u1-l1-e4',
              type: 'token-builder',
              prompt: 'Ordena les paraules per formar una pregunta educada.',
              instruction: 'Toca els mots en ordre sintàctic natural.',
              tokens: ['Perdoni,', 'on', 'és', 'la', 'biblioteca', 'central?'],
              correctSequence: ['Perdoni,', 'on', 'és', 'la', 'biblioteca', 'central?'],
              separator: ' ',
              explanation:
                'Per preguntar la ubicació d’un lloc estable s’empra "on és...?".'
            }
          ]
        },
        {
          id: 'cat-u1-l2',
          number: '1.2',
          title: 'Consonants clau: essa sorda/sonora i b/v',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'En català, distingir els sons entre vocals evita nombroses faltes d’ortografia. La essa sonora [z] vibra a les cordes vocals (casa, rosa, dotze, zebra) i s’escriu amb s simple intervocàlica o z; la essa sorda [s] no vibra (tassa, força, cel) i s’escriu amb ss entre vocals, c davant e/i o ç davant a/o/u.',
            keyConcepts: [
              {
                term: 'S simple vs. SS entre vocals',
                definition: 'Entre dues vocals, una sola s sempre sona sonora ("càsa"); per aconseguir el so sord cal duplicar-la ("tassa", "passar").'
              },
              {
                term: 'Alternança b / p i v / u',
                definition: 'Davant -ble escrivim b (amable); els derivats amb u ajuden amb la v (nou → nova, blau → blava).'
              }
            ],
            formulaOrExample: {
              label: 'Parelles mínimes sorda/sonora',
              content: 'cassa [s] (estri) vs. casa [z] (llar) · bellesa [z] vs. passa [s]',
              isCode: false
            },
            commonPitfall: 'Escriure "s" simple en paraules derivades com "dossar" o "professor", o posar "ss" després de consonant ("pensa", mai "penssa").'
          },
          exercises: [
            {
              id: 'cat-u1-l2-e1',
              type: 'multiple-choice',
              prompt: 'Quina opció escriu correctament tots quatre mots amb essa sorda o sonora?',
              options: [
                'plaça, tassa, casa, pinzell',
                'plassa, tasa, cassa, pincell',
                'plaça, tasa, casa, pinssell',
                'plaza, tassa, caza, pinzell'
              ],
              correctIndex: 0,
              explanation:
                'Plaça (ç davant a, sorda), tassa (ss entre vocals, sorda), casa (s entre vocals, sonora) i pinzell (z sonora).'
            },
            {
              id: 'cat-u1-l2-e2',
              type: 'fill-blank',
              prompt: 'Tria la grafia correcta per mantenir el so sord entre dues vocals.',
              before: 'Aquest semestre faig una pa',
              after: 'da llarga pel jardí botànic cada tarda.',
              choices: ['ssa', 'sa', 'za', 'ça'],
              correctChoice: 'ssa',
              explanation:
                '"Passejada" porta ss entre vocals per representar la essa sorda.'
            },
            {
              id: 'cat-u1-l2-e3',
              type: 'multiple-choice',
              prompt: 'Per què el femení de "nou" s’escriu "nova" (amb v) mentre que el de "llop" s’escriu "lloba" (amb b)?',
              options: [
                'Per la regla de derivació: u final de mot correspon generalment a v, i p final sovint correspon a b.',
                'És una excepció completament arbitrària sense cap regla.',
                'Perquè en català mai no existeix la b entre vocals.',
                'Només quan l’adjectiu va darrere del nom.'
              ],
              correctIndex: 0,
              explanation:
                'Exemples regulars: blau/blava, viu/viva, esportiu/esportiva vs. llop/lloba, sap/saber.'
            },
            {
              id: 'cat-u1-l2-e4',
              type: 'matching',
              prompt: 'Associa cada paraula amb el grup consonàntic o regla corresponent.',
              pairs: [
                { id: 'cs1', left: 'col·legi / il·lusió', right: 'Ela geminada (l·l)' },
                { id: 'cs2', left: 'formatge / viatge', right: 'Grup -tg- davant e/i (vs. -tj- davant a/o)' },
                { id: 'cs3', left: 'metge / jutge', right: 'Grup -tg- en posició medial' },
                { id: 'cs4', left: 'pàgina / girafa', right: 'G davant e/i (mai j davant e/i llevat excepcions)' }
              ],
              explanation:
                'La regla d’or: davant e, i s’escriu g (girar, gent) i tg (viatges), tret de mots com jersei o Jesús.'
            }
          ]
        },
        {
          id: 'cat-u1-l3',
          number: '1.3',
          title: 'Articles definits i regla d’apostrofació',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'L’article definit s’apostrofa (l’) davant noms singulars que comencen per vocal o h muda. Però atenció a l’excepció femenina fonamental: l’article "la" NO s’apostrofa davant "i" o "u" àtones (la universitat, la història, la il·lusió). En canvi, si la i/u és tònica, sí que s’apostrofa (l’illa, l’urna).',
            keyConcepts: [
              {
                term: 'Masculí singular (el → l’)',
                definition: 'S’apostrofa sempre davant vocal o h muda: l’home, l’avió, l’institut, l’últim.'
              },
              {
                term: 'I/U consonàntiques',
                definition: 'No s’apostrofen mai ni en masculí ni en femení: el iogurt, la hiena, el uadi.'
              }
            ],
            formulaOrExample: {
              label: 'Prova d’accentuació femenina',
              content: 'la i-llú-mi-na-ci-ó (àtona → la) vs. l’i-lla (tònica → l’)',
              isCode: false
            },
            commonPitfall: 'Escriure "l’universitat" o "l’història" per analogia amb el masculí.'
          },
          exercises: [
            {
              id: 'cat-u1-l3-e1',
              type: 'interactive-lab',
              labType: 'catalan-apostrophe',
              prompt: 'Laboratori morfològic: selecciona l’article correcte per a cadascun d’aquests substantius amb dificultat.',
              instruction: 'Analitza el gènere i si la vocal inicial i/u és tònica o àtona.',
              targetDescription: 'Objectiu: Encertar tots 4 substantius aplicant les regles d’apostrofació de l’IEC.',
              explanation:
                '"La universitat" i "la història" comencen per i/u àtones; "l’illa" té i tònica; "l’institut" és masculí.'
            },
            {
              id: 'cat-u1-l3-e2',
              type: 'multiple-choice',
              prompt: 'Quina opció té TOTS els articles ben escrits?',
              options: [
                'l’aigua, la universitat, l’home, la història',
                'la aigua, l’universitat, el home, l’història',
                'l’aigua, l’universitat, l’home, la història',
                'l’aigua, la universitat, l’home, l’història'
              ],
              correctIndex: 0,
              explanation:
                'Aigua (a → l’), universitat (femení u àtona → la), home (masculí h muda → l’), història (femení h+i àtona → la).'
            },
            {
              id: 'cat-u1-l3-e3',
              type: 'fill-blank',
              prompt: 'Tria l’article adequat davant del mot femení "entrevista".',
              before: 'A quina hora comença ',
              after: ' entrevista amb el degà?',
              choices: ["l'", 'la', 'el', 'els'],
              correctChoice: "l'",
              explanation:
                '"Entrevista" comença per e, de manera que s’apostrofa normalment: l’entrevista.'
            },
            {
              id: 'cat-u1-l3-e4',
              type: 'multiple-choice',
              prompt: 'Com s’escriu correctament l’article davant les paraules "iogurt" i "hiena"?',
              options: [
                'el iogurt / la hiena (no s’apostrofen davant i/u consonàntiques)',
                'l’iogurt / l’hiena',
                'el iogurt / l’hiena',
                'l’iogurt / la hiena'
              ],
              correctIndex: 0,
              explanation:
                'Quan i/u fan so de consonant (semiconsonant), bloquegen l’apostrofació.'
            }
          ]
        },
        {
          id: 'cat-u1-l4',
          number: '1.4',
          title: 'Verbs ser, estar i haver-hi en present',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'El català fa servir "ser" per situar llocs o subjectes definits ("El museu és al centre", "La Marta és a classe"), i reserva "estar" per a estats transitoris o permanència puntual amb durada ("Estic cansat", "Estarem a Girona dos mesos"). Per expressar existència indeterminada fem servir el verb impersonal "hi ha".',
            keyConcepts: [
              {
                term: 'Localització definida = SER',
                definition: 'Diem "On és l’aula?" o "Les claus són damunt la taula", no pas "estan".'
              },
              {
                term: 'Hi ha sempre en singular',
                definition: 'És invariable: "Hi ha un estudiant" i "Hi ha trenta estudiants" (mai "hi han").'
              }
            ],
            formulaOrExample: {
              label: 'Contrast fonamental',
              content: 'La facultat és al Raval (lloc) · Jo estic concentrat (estat) · Hi ha classe avui (existència)',
              isCode: false
            },
            commonPitfall: 'Fer servir "estar" per a la ubicació física ("El llibre està a la motxilla" en lloc de "El llibre és a la motxilla").'
          },
          exercises: [
            {
              id: 'cat-u1-l4-e1',
              type: 'multiple-choice',
              prompt: 'Vols preguntar on es troba l’aula 204. Quina frase és genuïna en català normatiu?',
              options: [
                'Perdoni, on és l’aula 204?',
                'Perdoni, on està l’aula 204?',
                'Perdoni, on hi ha l’aula 204?',
                'Perdoni, on són l’aula 204?'
              ],
              correctIndex: 0,
              explanation:
                'Amb subjecte definit (l’aula 204), la ubicació es construeix amb "ser".'
            },
            {
              id: 'cat-u1-l4-e2',
              type: 'fill-blank',
              prompt: 'Completa amb la forma impersonal d’existència.',
              before: 'A la taula ',
              after: ' tres diccionaris i un ordinador portàtil.',
              choices: ['hi ha', 'hi han', 'són', 'estan'],
              correctChoice: 'hi ha',
              explanation:
                'El verb haver-hi en present sempre té la forma singular "hi ha".'
            },
            {
              id: 'cat-u1-l4-e3',
              type: 'token-builder',
              prompt: 'Forma una frase indicant un estat anímic temporal.',
              instruction: 'Ordena les fitxes.',
              tokens: ['Avui', 'nosaltres', 'estem', 'molt', 'contents', 'amb', 'el', 'projecte.'],
              correctSequence: ['Avui', 'nosaltres', 'estem', 'molt', 'contents', 'amb', 'el', 'projecte.'],
              separator: ' ',
              explanation:
                'Amb estats d’ànim puntuals o transitoris s’usa "estar".'
            },
            {
              id: 'cat-u1-l4-e4',
              type: 'matching',
              prompt: 'Assigna el verb adequat a cada context.',
              pairs: [
                { id: 'v1', left: 'El museu ___ davant del parc', right: 'és (localització definida)' },
                { id: 'v2', left: 'A l’aula ___ vint cadires', right: 'hi ha (existència indefinida)' },
                { id: 'v3', left: 'La Maria ___ malalta avui', right: 'està (estat transitori)' },
                { id: 'v4', left: 'En Marc ___ arquitecte', right: 'és (professió/identitat)' }
              ],
              explanation:
                'Aquesta distinció clara evita la majoria d’interferències en nivells inicials.'
            }
          ]
        }
      ]
    },
    {
      id: 'cat-u2',
      number: 2,
      title: 'Present d’indicatiu, verbs irregulars i contraccions',
      objective: 'Conjugar tots els patrons bàsics del present, usar preposicions i dir l’hora.',
      lessons: [
        {
          id: 'cat-u2-l1',
          number: '2.1',
          title: 'Les tres conjugacions en present i verbs incoatius',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'Els verbs catalans es divideixen en tres conjugacions: 1a (-AR, parlar), 2a (-ER / -RE, témer, perdre) i 3a (-IR, dormir, servir). La majoria de verbs de la 3a conjugació són incoatius i afegeixen l’increment -eix- en totes les persones del singular i en la 3a del plural.',
            keyConcepts: [
              {
                term: 'Primera persona en -o',
                definition: 'En català central, la 1a persona singular acaba en -o: parlo, perdo, dormo, serveixo.'
              },
              {
                term: 'Verbs incoatius (-eix-)',
                definition: 'Serveixo, serveixes, serveix, servim, serviu, serveixen (sense -eix- a nosaltres i vosaltres).'
              }
            ],
            formulaOrExample: {
              label: 'Model 3a conjugació incoativa (llegir)',
              content: 'llegeixo · llegeixes · llegeix · llegim · llegiu · llegeixen',
              isCode: false
            },
            commonPitfall: 'Oblidar l’accent diacrític o l’increment -eix- en verbs com "llegir", "servir" o "conduir" (condueixo).'
          },
          exercises: [
            {
              id: 'cat-u2-l1-e1',
              type: 'fill-blank',
              prompt: 'Conjuga el verb "estudiar" per a "nosaltres".',
              before: 'Cada tarda nosaltres ',
              after: ' català junts a la biblioteca.',
              choices: ['estudiem', 'estudio', 'estudies', 'estudieu'],
              correctChoice: 'estudiem',
              explanation:
                'Per a "nosaltres", els verbs de la 1a conjugació acaben en -em (estudiem).'
            },
            {
              id: 'cat-u2-l1-e2',
              type: 'multiple-choice',
              prompt: 'Quina és la forma correcta del verb incoatiu "llegir" per a "ella"?',
              options: ['llegeix', 'llegix', 'llegueix', 'llega'],
              correctIndex: 0,
              explanation:
                'L’estàndard general fa servir l’increment -eix-: ella llegeix.'
            },
            {
              id: 'cat-u2-l1-e3',
              type: 'matching',
              prompt: 'Relaciona cada pronom amb la forma correcta del present.',
              pairs: [
                { id: 'c1', left: 'Jo (treballar)', right: 'treballo' },
                { id: 'c2', left: 'Tu (treballar)', right: 'treballes' },
                { id: 'c3', left: 'Nosaltres (servir)', right: 'servim' },
                { id: 'c4', left: 'Ells (servir)', right: 'serveixen' }
              ],
              explanation:
                'A "nosaltres" i "vosaltres" desapareix l’increment -eix-.'
            },
            {
              id: 'cat-u2-l1-e4',
              type: 'token-builder',
              prompt: 'Construeix una frase sobre la rutina setmanal.',
              instruction: 'Ordena les paraules.',
              tokens: ['Els', 'dimarts', 'jo', 'arribo', 'a', 'les', 'nou.'],
              correctSequence: ['Els', 'dimarts', 'jo', 'arribo', 'a', 'les', 'nou.'],
              separator: ' ',
              explanation:
                'Amb l’article plural ("els dimarts") expressem regularitat setmanal.'
            }
          ]
        },
        {
          id: 'cat-u2-l2',
          number: '2.2',
          title: 'Verbs irregulars essencials (fer, dir, anar, venir, poder, voler)',
          durationMinutes: 7,
          xpReward: 30,
          brief: {
            summary:
              'Sis verbs d’altíssima freqüència presenten arrels irregulars al present d’indicatiu. Cal memoritzar-los especialment en les tres persones del singular i la tercera del plural, ja que "nosaltres" i "vosaltres" solen recuperar l’arrel regular (fem, dieu, anem, venim, podem, volem).',
            keyConcepts: [
              {
                term: 'Fer i Dir',
                definition: 'faig, fas, fa, fem, feu, fan | dic, dius, diu, diem, dieu, diuen.'
              },
              {
                term: 'Anar i Venir',
                definition: 'vaig, vas, va, anem, aneu, van | vinc, vens, ve, venim, veniu, vénen (o venen).'
              },
              {
                term: 'Poder i Voler',
                definition: 'puc, pots, pot, podem, podeu, poden | vull, vols, vol, volem, voleu, volen.'
              }
            ],
            formulaOrExample: {
              label: 'Primera persona irregular característica',
              content: 'faig (fer) · dic (dir) · vaig (anar) · vinc (venir) · puc (poder) · vull (voler)',
              isCode: false
            },
            commonPitfall: 'Confondre les formes "anem" (nosaltres anem) amb "vam" (auxiliar de passat perifràstic!).'
          },
          exercises: [
            {
              id: 'cat-u2-l2-e1',
              type: 'multiple-choice',
              prompt: 'Quina és la frase correcta amb els verbs "voler" i "poder"?',
              options: [
                'Jo vull venir amb tu, però avui no puc sortir d’hora.',
                'Jo volo venir amb tu, però avui no podo sortir d’hora.',
                'Jo vull venir amb tu, però avui no poso sortir d’hora.',
                'Jo voleixo venir amb tu, però avui no puc sortir d’hora.'
              ],
              correctIndex: 0,
              explanation:
                'Jo vull (de voler) i jo puc (de poder) són les formes pròpies de la 1a persona del present.'
            },
            {
              id: 'cat-u2-l2-e2',
              type: 'fill-blank',
              prompt: 'Completa amb la forma correcta de "fer" per a "nosaltres".',
              before: 'Aquest cap de setmana nosaltres ',
              after: ' una excursió al Pedraforca.',
              choices: ['fem', 'faig', 'fan', 'fèiem'],
              correctChoice: 'fem',
              explanation:
                '"Nosaltres fem" es pronuncia i escriu amb e tancada, sense a ni s.'
            },
            {
              id: 'cat-u2-l2-e3',
              type: 'matching',
              prompt: 'Emparella cada infinitiu amb la seva 1a persona del singular (jo) en present.',
              pairs: [
                { id: 'ir1', left: 'fer', right: 'faig' },
                { id: 'ir2', left: 'dir', right: 'dic' },
                { id: 'ir3', left: 'venir', right: 'vinc' },
                { id: 'ir4', left: 'tenir', right: 'tinc' }
              ],
              explanation:
                'Observa les terminacions velars -c en dic, vinc, tinc, puc.'
            },
            {
              id: 'cat-u2-l2-e4',
              type: 'token-builder',
              prompt: 'Construeix una pregunta amb el verb venir per a "vosaltres".',
              instruction: 'Ordena els mots.',
              tokens: ['Vosaltres', 'veniu', 'demà', 'a', 'la', 'conferència?'],
              correctSequence: ['Vosaltres', 'veniu', 'demà', 'a', 'la', 'conferència?'],
              separator: ' ',
              explanation:
                'En la 2a del plural, venir recupera l’arrel ven- (veniu).'
            }
          ]
        },
        {
          id: 'cat-u2-l3',
          number: '2.3',
          title: 'Contraccions i preposicions a, en, amb, per / per a',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'Les preposicions a, de i per es fusionen amb "el" i "els" formant al, als, del, dels, pel, pels, EXCEPTE quan l’article va apostrofat ("a l’hospital", "de l’estudi"). Pel que fa a les preposicions espacials, "a" indica punt concret ("Visc a Lleida") i "en" introdueix determinats indefinits ("en un poble") o mitjans ("en tren").',
            keyConcepts: [
              {
                term: 'A vs. En (lloc)',
                definition: 'Davant topònims i noms amb article definit es fa servir "a" ("Treballo a l’oficina"). Davant "un/a", "algun", "aquest" s’usa "en" ("en aquesta aula").'
              },
              {
                term: 'Per vs. Per a',
                definition: '"Per" expressa causa, mitjà o temps ("Ho faig per tu", "per Nadal"); "per a" indica destinatari o finalitat clara ("Un llibre per a la Laia").'
              }
            ],
            formulaOrExample: {
              label: 'Regla d’or de contraccions',
              content: 'Vaig al mercat (el mercat) vs. Vaig a l’edifici (l’edifici)',
              isCode: false
            },
            commonPitfall: 'Dir "Visc en Barcelona" o "Escric en un bolígraf" en lloc de "Visc a Barcelona" i "Escric amb un bolígraf".'
          },
          exercises: [
            {
              id: 'cat-u2-l3-e1',
              type: 'multiple-choice',
              prompt: 'Tria l’oració que aplica correctament contracció i apostrofació.',
              options: [
                'Vinc del despatx i vaig a l’arxiu general.',
                'Vinc de el despatx i vaig al arxiu general.',
                'Vinc de l’despatx i vaig a l’arxiu general.',
                'Vinc del despatx i vaig al arxiu general.'
              ],
              correctIndex: 0,
              explanation:
                'Despatx (consonant → del); arxiu (vocal → a l’arxiu).'
            },
            {
              id: 'cat-u2-l3-e2',
              type: 'fill-blank',
              prompt: 'Completa amb la contracció adequada de "per + els".',
              before: 'Aquest camí passa ',
              after: ' boscos del Montseny.',
              choices: ['pels', 'per els', 'dels', 'als'],
              correctChoice: 'pels',
              explanation:
                'per + els = pels obligatòriament.'
            },
            {
              id: 'cat-u2-l3-e3',
              type: 'multiple-choice',
              prompt: 'Quina preposició és correcta davant del topònim d’una ciutat?',
              options: [
                'Treballo a Girona i estudio a Barcelona.',
                'Treballo en Girona i estudio en Barcelona.',
                'Treballo amb Girona i estudio a Barcelona.',
                'Treballo per Girona i estudio en Barcelona.'
              ],
              correctIndex: 0,
              explanation:
                'Davant noms de ciutats, pobles i països s’utilitza sempre la preposició "a" per indicar situació.'
            },
            {
              id: 'cat-u2-l3-e4',
              type: 'token-builder',
              prompt: 'Construeix l’oració amb les contraccions adients.',
              instruction: 'Ordena els blocs.',
              tokens: ['El', 'llibre', 'del', 'professor', 'és', 'al', 'calaix.'],
              correctSequence: ['El', 'llibre', 'del', 'professor', 'és', 'al', 'calaix.'],
              separator: ' ',
              explanation:
                'de + el = del; a + el = al.'
            }
          ]
        },
        {
          id: 'cat-u2-l4',
          number: '2.4',
          title: 'Pronoms interrogatius i sistema horari tradicional',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'Els interrogatius bàsics són qui, què, quin/a, on, quan, com, per què i quant/a. En el sistema horari català tradicional, comptem els quarts cap a l’hora següent: les 9:15 són "un quart de deu", les 9:30 "dos quarts de deu" i les 9:45 "tres quarts de deu".',
            keyConcepts: [
              {
                term: 'Què vs. Quin/Quina',
                definition: '"Què" va sol ("Què vols?"); "Quin/a" acompanya un nom ("Quin curs fas?").'
              },
              {
                term: 'Per què vs. Perquè',
                definition: '"Per què?" (pregunta, dues paraules); "Perquè" (resposta causal, junta).'
              }
            ],
            formulaOrExample: {
              label: 'Relació d’hores',
              content: '10:15 = Un quart d’onze · 10:30 = Dos quarts d’onze · 10:45 = Tres quarts d’onze',
              isCode: false
            },
            commonPitfall: 'Dir "les deu i quart" en lloc d’"un quart d’onze" o confondre l’hora de referència en els quarts.'
          },
          exercises: [
            {
              id: 'cat-u2-l4-e1',
              type: 'multiple-choice',
              prompt: 'Si són les 16:45, quina hora és segons el sistema horari tradicional català?',
              options: [
                'Tres quarts de cinc de la tarda',
                'Tres quarts de quatre de la tarda',
                'Un quart de cinc de la tarda',
                'Quatre quarts de quatre'
              ],
              correctIndex: 0,
              explanation:
                'Entre les 4 i les 5 han passat tres quarts de la cinquena hora.'
            },
            {
              id: 'cat-u2-l4-e2',
              type: 'fill-blank',
              prompt: 'Tria l’interrogatiu correcte quan va seguit d’un substantiu.',
              before: '',
              after: ' assignatura t’agrada més aquest semestre?',
              choices: ['Quina', 'Què', 'Qui', 'Com'],
              correctChoice: 'Quina',
              explanation:
                'Davant d’un nom femení singular s’empra "Quina".'
            },
            {
              id: 'cat-u2-l4-e3',
              type: 'matching',
              prompt: 'Emparella cada mot interrogatiu amb la resposta lògica.',
              pairs: [
                { id: 'in1', left: 'Qui truca a la porta?', right: 'La coordinadora del curs.' },
                { id: 'in2', left: 'Quan comença l’examen?', right: 'Dimecres a dos quarts de deu.' },
                { id: 'in3', left: 'Quant costa el cafè?', right: 'Un euro amb seixanta.' },
                { id: 'in4', left: 'Per què arribes tard?', right: 'Perquè el tren s’ha aturat.' }
              ],
              explanation:
                'Cadascun respon a persona, temps, quantitat i causa.'
            },
            {
              id: 'cat-u2-l4-e4',
              type: 'multiple-choice',
              prompt: 'Com s’escriuen correctament la pregunta i la resposta causal?',
              options: [
                '—Per què estudies català? —Perquè visc a Tarragona.',
                '—Perquè estudies català? —Per què visc a Tarragona.',
                '—Perque estudies català? —Per que visc a Tarragona.',
                '—Per què estudies català? —Per que visc a Tarragona.'
              ],
              correctIndex: 0,
              explanation:
                'Pregunta separada ("Per què"), resposta junta ("Perquè").'
            }
          ]
        }
      ]
    },
    {
      id: 'cat-u3',
      number: 3,
      title: 'Quantificadors, passats i concordança',
      objective: 'Narra fets passats, usar numerals D-U-C, distingir perifràstic/imperfet i concordar adjectius.',
      lessons: [
        {
          id: 'cat-u3-l1',
          number: '3.1',
          title: 'Al mercat, numerals (regla D-U-C) i quantificadors',
          durationMinutes: 6,
          xpReward: 25,
          brief: {
            summary:
              'Els numerals del 21 al 29 porten "-i-" entre la desena i la unitat (vint-i-u, vint-i-quatre), mentre que del 31 al 99 només porten un guionet (trenta-dos, quaranta-cinc) seguint la regla D-U-C (Desenes-Unitats-Centenes). Recorda la concordança de gènere de dos/dues.',
            keyConcepts: [
              {
                term: 'Dos vs. Dues',
                definition: 'Masculí: dos quilos, dos euros. Femení: dues pomes, dues hores.'
              },
              {
                term: 'Gaire vs. Molt / Prou',
                definition: '"Gaire" s’usa en frases negatives i interrogatives ("No tinc gaire gana"); "prou" és invariable.'
              }
            ],
            formulaOrExample: {
              label: 'Regla D-U-C en acció',
              content: '23 = vint-i-tres · 48 = quaranta-vuit · 235 = dos-cents trenta-cinc',
              isCode: false
            },
            commonPitfall: 'Oblidar el guionet a les centenes ("dos-cents", "tres-centes") o posar "i" a partir del 31 ("trenta-i-u" és incorrecte!).'
          },
          exercises: [
            {
              id: 'cat-u3-l1-e1',
              type: 'multiple-choice',
              prompt: 'Quina petició a una botiga és gramaticalment impecable?',
              options: [
                'Bon dia, voldria dues ampolles d’oli i dos quilos de taronges.',
                'Bon dia, voldria dos ampolles d’oli i dues quilos de taronges.',
                'Bon dia, voldria dues ampolles d’oli i dues quilos de taronges.',
                'Bon dia, voldria dos ampolles d’oli i dos quilos de taronges.'
              ],
              correctIndex: 0,
              explanation:
                'Ampolla (f.) → dues; quilo (m.) → dos.'
            },
            {
              id: 'cat-u3-l1-e2',
              type: 'fill-blank',
              prompt: 'Completa la frase negativa amb el quantificador adequat.',
              before: 'Avui no queda ',
              after: ' llet a la nevera; n’haurem de comprar.',
              choices: ['gaire', 'molts', 'bastants', 'dues'],
              correctChoice: 'gaire',
              explanation:
                'En negacions, "gaire" expressa quantitat escassa.'
            },
            {
              id: 'cat-u3-l1-e3',
              type: 'token-builder',
              prompt: 'Construeix una petició cortesa per pagar amb targeta.',
              instruction: 'Ordena els mots.',
              tokens: ['Perdoni,', 'puc', 'pagar', 'amb', 'targeta,', 'si', 'us', 'plau?'],
              correctSequence: ['Perdoni,', 'puc', 'pagar', 'amb', 'targeta,', 'si', 'us', 'plau?'],
              separator: ' ',
              explanation:
                '"Si us plau" s’escriu en tres mots separats.'
            },
            {
              id: 'cat-u3-l1-e4',
              type: 'multiple-choice',
              prompt: 'Com s’escriu correctament el nombre 47 segons la regla D-U-C?',
              options: ['quaranta-set', 'quaranta-i-set', 'quaranta set', 'quarantaset'],
              correctIndex: 0,
              explanation:
                'Només els números del 21 al 29 porten "-i-"; a partir del 31 van units únicament amb guionet.'
            }
          ]
        },
        {
          id: 'cat-u3-l2',
          number: '3.2',
          title: 'El passat perifràstic (vaig + infinitiu)',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'Per parlar d’accions acabades en el passat, el català usa habitualment el passat perifràstic: auxiliar anar (vaig, vas, va, vam, vau, van) seguit de l’infinitiu. Com que el verb principal roman en infinitiu, és un temps extraordinàriament regular.',
            keyConcepts: [
              {
                term: 'Auxiliar de passat',
                definition: 'jo vaig, tu vas, ell va, nosaltres vam (vàrem), vosaltres vau (vàreu), ells van.'
              },
              {
                term: 'Doble "anar"',
                definition: '"Ahir vaig anar a classe" significa "jo hi vaig anar ahir" (passat).'
              }
            ],
            formulaOrExample: {
              label: 'Fórmula',
              content: 'Ahir [vaig] + [llegir] un capítol = Jo vaig llegir un capítol',
              isCode: false
            },
            commonPitfall: 'Utilitzar "vem" o "veu" en comptes de "vam" i "vau" a l’escrit normatiu.'
          },
          exercises: [
            {
              id: 'cat-u3-l2-e1',
              type: 'multiple-choice',
              prompt: 'Com es diu "Ahir nosaltres vam visitar el museu" correctament?',
              options: [
                'Ahir vam visitar el museu.',
                'Ahir anem visitar el museu.',
                'Ahir vem visitar el museu.',
                'Ahir vaig visitar el museu.'
              ],
              correctIndex: 0,
              explanation:
                '"Vam" (o vàrem) és la forma normativa per a "nosaltres".'
            },
            {
              id: 'cat-u3-l2-e2',
              type: 'fill-blank',
              prompt: 'Transforma l’acció al passat perifràstic per a "ells".',
              before: 'Dissabte passat, en Joan i la Núria ',
              after: ' un pastís de xocolata.',
              choices: ['van fer', 'van fent', 'fan', 'vau fer'],
              correctChoice: 'van fer',
              explanation:
                '3a persona del plural: van + infinitiu ("fer").'
            },
            {
              id: 'cat-u3-l2-e3',
              type: 'matching',
              prompt: 'Emparella cada subjecte amb la seva forma en passat perifràstic.',
              pairs: [
                { id: 'pp1', left: 'Jo (escriure)', right: 'vaig escriure' },
                { id: 'pp2', left: 'Tu (comprar)', right: 'vas comprar' },
                { id: 'pp3', left: 'Vosaltres (venir)', right: 'vau venir' },
                { id: 'pp4', left: 'Ella (sortir)', right: 'va sortir' }
              ],
              explanation:
                'El verb principal mai no es flexiona en aquest temps.'
            },
            {
              id: 'cat-u3-l2-e4',
              type: 'token-builder',
              prompt: 'Construeix una frase en passat sobre un viatge.',
              instruction: 'Ordena les peces.',
              tokens: ['L’estiu', 'passat', 'vaig', 'anar', 'a', 'Menorca', 'en', 'vaixell.'],
              correctSequence: ['L’estiu', 'passat', 'vaig', 'anar', 'a', 'Menorca', 'en', 'vaixell.'],
              separator: ' ',
              explanation:
                '"Vaig anar" combina auxiliar + infinitiu.'
            }
          ]
        },
        {
          id: 'cat-u3-l3',
          number: '3.3',
          title: 'L’imperfet d’indicatiu i contrast amb el perifràstic',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'Mentre el passat perifràstic explica fets puntuals acabats ("Ahir vaig sopar fora"), l’imperfet descriu hàbits repetits del passat ("Quan era petit sopava a les vuit"), situacions en curs o descripcions ("Feia sol i el mar estava tranquil"). Es forma amb -ava (1a conj.) o -ia (2a/3a conj.).',
            keyConcepts: [
              {
                term: 'Terminacions d’imperfet',
                definition: '1a conj: parlava, parlaves, parlava, parlàvem, parlàveu, parlaven · 2a/3a: temia / dormia (accent a -íem / -íeu).'
              },
              {
                term: 'Imperfets irregulars clau',
                definition: 'Ser → era, eres, era, érem, éreu, eren · Veure → veia · Dir → deia · Fer → feia.'
              }
            ],
            formulaOrExample: {
              label: 'Combinació narrativa clàssica',
              content: 'Mentre jo estudiava (imperfet, fons), va sonar el telèfon (perifràstic, acció puntual)',
              isCode: false
            },
            commonPitfall: 'Oblidar l’accent gràfic en la 1a i 2a persona del plural de l’imperfet ("parlàvem", "dormíem", "érem").'
          },
          exercises: [
            {
              id: 'cat-u3-l3-e1',
              type: 'multiple-choice',
              prompt: 'Tria la frase que combina correctament hàbit passat (imperfet) i fet puntual (perifràstic).',
              options: [
                'Quan vivia a Girona anava sovint al teatre, però aquell divendres vaig quedar-me a casa.',
                'Quan vaig viure a Girona anava sovint al teatre, però aquell divendres quedava a casa.',
                'Quan vivia a Girona vaig anar sempre al teatre.',
                'Quan vivien a Girona anaven ahir al teatre.'
              ],
              correctIndex: 0,
              explanation:
                '"Vivia" i "anava" marquen el marc habitual; "vaig quedar-me" marca un esdeveniment puntual.'
            },
            {
              id: 'cat-u3-l3-e2',
              type: 'fill-blank',
              prompt: 'Completa amb l’imperfet del verb "ser" per a "nosaltres".',
              before: 'Fa deu anys ',
              after: ' estudiants de primer curs.',
              choices: ['érem', 'erem', 'vam ser', 'som'],
              correctChoice: 'érem',
              explanation:
                '"Érem" i "éreu" sempre porten accent obert (esdrúixoles o planes acabades en -em/-eu? No, érem és plana acabada en -em, amb e tancada).'
            },
            {
              id: 'cat-u3-l3-e3',
              type: 'matching',
              prompt: 'Emparella cada infinitiu amb la seva forma de 1a persona de l’imperfet.',
              pairs: [
                { id: 'im1', left: 'fer', right: 'feia' },
                { id: 'im2', left: 'dir', right: 'deia' },
                { id: 'im3', left: 'veure', right: 'veia' },
                { id: 'im4', left: 'cantar', right: 'cantava' }
              ],
              explanation:
                'Els irregulars feia, deia, veia són molt habituals en descripcions.'
            },
            {
              id: 'cat-u3-l3-e4',
              type: 'multiple-choice',
              prompt: 'Com s’escriu correctament la 1a persona del plural de l’imperfet de "parlar" i de "dormir"?',
              options: [
                'parlàvem / dormíem',
                'parlavem / dormiem',
                'parlàvam / dormíam',
                'parlàvem / dormíam'
              ],
              correctIndex: 0,
              explanation:
                'Totes dues porten accent: esdrúixola/plana en -em/-eu amb accentuació gràfica obligatòria.'
            }
          ]
        },
        {
          id: 'cat-u3-l4',
          number: '3.4',
          title: 'Expressió de preferències i concordança ortogràfica',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'Amb el verb "agradar", allò que ens agrada funciona com a subjecte i concorda en nombre amb el verb ("M’agrada la música", "M’agraden els llibres"). En passar noms i adjectius al plural femení (-es), cal aplicar alternances ortogràfiques per conservar el so original.',
            keyConcepts: [
              {
                term: 'Alternances de plural femení (-es)',
                definition: 'c → qu (vaca/vaques) · g → gu (amiga/amigues) · j → g (platja/platges, taronja/taronges) · gu → gü (llengua/llengües).'
              },
              {
                term: 'Concordança d’agradar',
                definition: 'Davant infinitiu sempre singular ("M’agrada nedar"); davant plural sempre plural ("Els agraden les ciències").'
              }
            ],
            formulaOrExample: {
              label: 'Transformacions regulars',
              content: 'blanca → blanques · llarga → llargues · roja → roges · aigua → aigües',
              isCode: false
            },
            commonPitfall: 'Dir "M’agrada les pel·lícules" sense posar el verb en plural.'
          },
          exercises: [
            {
              id: 'cat-u3-l4-e1',
              type: 'multiple-choice',
              prompt: 'Quina opció és gramaticalment correcta?',
              options: [
                'M’agraden molt les ciències experimentals.',
                'M’agrada molt les ciències experimentals.',
                'Jo agrado molt les ciències experimentals.',
                'Em agraden molt les ciències experimentals.'
              ],
              correctIndex: 0,
              explanation:
                '"Les ciències" és subjecte plural (agraden) i el pronom "em" s’apostrofa (m’).'
            },
            {
              id: 'cat-u3-l4-e2',
              type: 'fill-blank',
              prompt: 'Forma el plural correcte d’"amiga".',
              before: 'Tinc dues ',
              after: ' que estudien arquitectura a València.',
              choices: ['amigues', 'amiges', 'amigas', 'amiga'],
              correctChoice: 'amigues',
              explanation:
                'g → gu davant -es per mantenir el so suau.'
            },
            {
              id: 'cat-u3-l4-e3',
              type: 'matching',
              prompt: 'Emparella cada singular amb el seu plural amb canvi ortogràfic.',
              pairs: [
                { id: 'pl1', left: 'vaca', right: 'vaques' },
                { id: 'pl2', left: 'platja', right: 'platges' },
                { id: 'pl3', left: 'pàgina', right: 'pàgines' },
                { id: 'pl4', left: 'llengua', right: 'llengües' }
              ],
              explanation:
                'La dièresi a "llengües" indica que la u es pronuncia.'
            },
            {
              id: 'cat-u3-l4-e4',
              type: 'token-builder',
              prompt: 'Expressa una preferència comparativa en català.',
              instruction: 'Ordena els elements.',
              tokens: ['M’agrada', 'més', 'escoltar', 'música', 'que', 'mirar', 'la', 'televisió.'],
              correctSequence: ['M’agrada', 'més', 'escoltar', 'música', 'que', 'mirar', 'la', 'televisió.'],
              separator: ' ',
              explanation:
                'Amb infinitius ("escoltar") el verb agradar va en singular.'
            }
          ]
        }
      ]
    },
    {
      id: 'cat-u4',
      number: 4,
      title: 'Pronoms, futur, obligació i precisió normativa',
      objective: 'Consolidar la comunicació amb pronoms bàsics, perífrasis verbals i accents diacrítics.',
      lessons: [
        {
          id: 'cat-u4-l1',
          number: '4.1',
          title: 'Introducció als pronoms febles: en, hi i ho',
          durationMinutes: 7,
          xpReward: 35,
          brief: {
            summary:
              'Els pronoms febles donen fluïdesa i naturalitat al català perquè eviten repetir paraules. En un nivell A1 sòlid n’hi ha tres d’imprescindibles: "en" (quantitats indeterminades o complements amb de), "hi" (llocs i direccions) i "ho" (idees neutres o "això").',
            keyConcepts: [
              {
                term: 'EN (partitiu / "de")',
                definition: '—Tens cafè? —Sí, en tinc. / —Quants germans tens? —En tinc dos. / —Vens del cinema? —Sí, en vinc ara.'
              },
              {
                term: 'HI (lloc) i HO (neutre)',
                definition: '—Vas a la facultat? —Sí, hi vaig cada matí. / —Saps què ha passat? —No ho sé.'
              }
            ],
            formulaOrExample: {
              label: 'Substitució essencial',
              content: 'Vull tres pomes → En vull tres · Anem al parc → Hi anem · Crec això → Ho crec',
              isCode: false
            },
            commonPitfall: 'Deixar la frase coixa ("Sí, tinc tres" en lloc de "Sí, en tinc tres") o usar "el" en comptes d’"ho" per a idees neutres.'
          },
          exercises: [
            {
              id: 'cat-u4-l1-e1',
              type: 'multiple-choice',
              prompt: 'Et pregunten: "Quants cursos fas aquest semestre?". Quina resposta és natural en català?',
              options: [
                'En faig tres.',
                'Faig tres.',
                'Hi faig tres.',
                'Els faig tres.'
              ],
              correctIndex: 0,
              explanation:
                'Quan el nom ("cursos") s’elideix darrere un numeral o quantificador, és obligatori posar el pronom "en".'
            },
            {
              id: 'cat-u4-l1-e2',
              type: 'fill-blank',
              prompt: 'Substitueix el complement de lloc "a la biblioteca" pel pronom adequat.',
              before: '—Vas sovint a la biblioteca? —Sí, ',
              after: ' vaig cada tarda.',
              choices: ['hi', 'en', 'ho', 'la'],
              correctChoice: 'hi',
              explanation:
                'El pronom "hi" substitueix complements circumstancials de lloc no introduïts per "de".'
            },
            {
              id: 'cat-u4-l1-e3',
              type: 'matching',
              prompt: 'Relaciona cada pregunta amb la resposta pronominal correcta.',
              pairs: [
                { id: 'pr1', left: 'Tens bolígrafs?', right: 'Sí, en tinc dos.' },
                { id: 'pr2', left: 'Saps on és la secretaria?', right: 'No, no ho sé.' },
                { id: 'pr3', left: 'Ets a casa ara?', right: 'Sí, ara hi sóc.' },
                { id: 'pr4', left: 'Torneu del laboratori?', right: 'Sí, en tornem ara mateix.' }
              ],
              explanation:
                'Observa com "tornar DE" demana "en" mentre que "ser A" demana "hi".'
            },
            {
              id: 'cat-u4-l1-e4',
              type: 'token-builder',
              prompt: 'Respon positivament amb un pronom feble davant del verb.',
              instruction: 'Ordena les paraules per substituir "el que em dius".',
              tokens: ['Sí,', 'ho', 'entenc', 'perfectament.'],
              correctSequence: ['Sí,', 'ho', 'entenc', 'perfectament.'],
              separator: ' ',
              explanation:
                '"Ho" substitueix tota una oració o un concepte neutre.'
            }
          ]
        },
        {
          id: 'cat-u4-l2',
          number: '4.2',
          title: 'Expressió del futur i perífrasis d’obligació',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'Per parlar del futur, el català usa les terminacions -é, -às, -à, -em, -eu, -an afegides a l’infinitiu (parlaré, vindràs, farà). Per expressar obligació disposem de "haver de + infinitiu" (personal: he d’estudiar) i "caldre + infinitiu" (impersonal: cal estudiar).',
            keyConcepts: [
              {
                term: 'Haver de vs. Caldre',
                definition: '"He d’anar-hi" indica obligació del subjecte; "Cal estudiar més" indica necessitat general.'
              },
              {
                term: 'Evitar "tinc que"',
                definition: 'En català normatiu NO existeix "tinc que + infinitiu"; sempre diem "he de + infinitiu".'
              }
            ],
            formulaOrExample: {
              label: 'Obligació correcta',
              content: 'Jo he de practicar cada dia · Nosaltres hem de lliurar el treball · Cal llegir el temari',
              isCode: false
            },
            commonPitfall: 'Calcar l’estructura "tenir que" en lloc d’"haver de" o posar "s" final al futur de 1a persona ("parlarés" no, "parlaré").'
          },
          exercises: [
            {
              id: 'cat-u4-l2-e1',
              type: 'multiple-choice',
              prompt: 'Quina és la manera genuïna d’expressar una obligació personal en català?',
              options: [
                'Demà he d’aixecar-me a les set del matí.',
                'Demà tinc que aixecar-me a les set del matí.',
                'Demà aixecar-me a les set del matí.',
                'Demà calgo aixecar-me a les set del matí.'
              ],
              correctIndex: 0,
              explanation:
                'L’obligació personal es construeix sempre amb "haver de + infinitiu".'
            },
            {
              id: 'cat-u4-l2-e2',
              type: 'fill-blank',
              prompt: 'Completa amb la perífrasi impersonal de necessitat.',
              before: 'Per aprovar l’assignatura ',
              after: ' repassar els apunts cada setmana.',
              choices: ['cal', 'he de', 'tens que', 'calen'],
              correctChoice: 'cal',
              explanation:
                '"Cal + infinitiu" equival a "és necessari + infinitiu".'
            },
            {
              id: 'cat-u4-l2-e3',
              type: 'matching',
              prompt: 'Emparella cada verb amb la seva forma de futur simple (jo).',
              pairs: [
                { id: 'fu1', left: 'estudiar', right: 'estudiaré' },
                { id: 'fu2', left: 'fer', right: 'faré' },
                { id: 'fu3', left: 'tenir', right: 'tindré' },
                { id: 'fu4', left: 'venir', right: 'vindré' }
              ],
              explanation:
                'Observa l’epèntesi de la "d" en tindré i vindré.'
            },
            {
              id: 'cat-u4-l2-e4',
              type: 'multiple-choice',
              prompt: 'Quina forma correspon a "vosaltres" en futur del verb anar?',
              options: ['anireu', 'anareu', 'aneu', 'vau anar'],
              correctIndex: 0,
              explanation:
                'El futur d’anar té l’arrel ir-? No: aniré, aniràs, anirà, anirem, anireu, aniran!'
            }
          ]
        },
        {
          id: 'cat-u4-l3',
          number: '4.3',
          title: 'Accents diacrítics (reforma IEC) i conjuncions bàsiques',
          durationMinutes: 6,
          xpReward: 30,
          brief: {
            summary:
              'La reforma ortogràfica de l’IEC (2017) va reduir els accents diacrítics a només 15 parelles essencials (com bé/be, déu/deu, és/es, mà/ma, més/mes, món/mon, pèl/pel, què/que, sé/se, sí/si, són/son, té/te, ús/us, vós/vos). Altres mots com dona, soc, net o os ja no duen accent diacrític.',
            keyConcepts: [
              {
                term: 'Mots que conserven diacrític',
                definition: 'és (verb) / es (pronom) · més (quantitat) / mes (calendari) · té (verb) / te (beguda o pronom) · sí (afirmació) / si (condicional).'
              },
              {
                term: 'Mots que ja no en porten',
                definition: 'dona (muller i verb), soc (arrel/verb ser), molt (participi/quantitat), net (familiar/neta), feu (verb/substantiu).'
              }
            ],
            formulaOrExample: {
              label: 'Parella molt freqüent',
              content: 'Ell té (verb tenir) una tassa de te (infusió) · Ella és (verb ser) molt més (quantitat) ràpida',
              isCode: false
            },
            commonPitfall: 'Posar accent diacrític a "dóna" o "fóra" seguint normes antigues anteriors al 2017.'
          },
          exercises: [
            {
              id: 'cat-u4-l3-e1',
              type: 'multiple-choice',
              prompt: 'Tria la frase escrita d’acord amb els 15 accents diacrítics vigents de l’IEC.',
              options: [
                'Sí, ell ja sé que té més llibres que jo aquest mes.',
                'Si, ell ja se que te mes llibres que jo aquest més.',
                'Sí, la dóna té un néto molt simpàtic.',
                'Si, aquest té és molt bó i més calent.'
              ],
              correctIndex: 0,
              explanation:
                'Sí (afirmatiu), sé (verb saber), té (verb tenir), més (quantitat) porten accent diacrític; mes (gener/febrer) no en porta.'
            },
            {
              id: 'cat-u4-l3-e2',
              type: 'fill-blank',
              prompt: 'Selecciona la forma correcta sense accent diacrític segons la normativa vigent.',
              before: 'La professora ens ',
              after: ' un consell molt útil abans de l’examen.',
              choices: ['dona', 'dóna', 'donà', 'dóne'],
              correctChoice: 'dona',
              explanation:
                '"Dona" (tant substantiu com verb donar) ja no porta accent diacrític des de l’Ortografia de 2017.'
            },
            {
              id: 'cat-u4-l3-e3',
              type: 'matching',
              prompt: 'Relaciona cada mot amb accent diacrític amb el seu significat.',
              pairs: [
                { id: 'dc1', left: 'són (amb accent)', right: '3a pers. plural del verb ser (Ells són)' },
                { id: 'dc2', left: 'son (sense accent)', right: 'Ganes de dormir' },
                { id: 'dc3', left: 'pèl (amb accent)', right: 'Cabell o filament corporal' },
                { id: 'dc4', left: 'pel (sense accent)', right: 'Contracció de per + el' }
              ],
              explanation:
                'Aquestes 15 parelles eviten ambigüitats reals en la lectura.'
            },
            {
              id: 'cat-u4-l3-e4',
              type: 'multiple-choice',
              prompt: 'Quina conjunció adversativa introdueix una oposició total (equivalent a "sinó")?',
              options: [
                'No estudio medicina, sinó filologia catalana.',
                'No estudio medicina, si no filologia catalana.',
                'No estudio medicina, però filologia catalana.',
                'No estudio medicina, doncs filologia catalana.'
              ],
              correctIndex: 0,
              explanation:
                '"Sinó" (junt i agut) contraposa dos termes després d’una negació; "si no" (separat) és una condicional negativa.'
            }
          ]
        },
        {
          id: 'cat-u4-l4',
          number: '4.4',
          title: 'Connectors discursius i redacció acadèmica breu',
          durationMinutes: 6,
          xpReward: 40,
          brief: {
            summary:
              'Per redactar textos coherents —com un correu formal al degà o una breu exposició d’idees— cal connectar les oracions amb precisió: doncs (conseqüència, MAI causa!), tanmateix / tot i això (oposició), en primer lloc / finalment (ordre) i a més (addició).',
            keyConcepts: [
              {
                term: 'Doncs = Conseqüència (mai causa)',
                definition: 'Correcte: "Plou, doncs agafem el paraigua." Incorrecte: "No surto doncs plou" (allà cal "perquè" o "ja que").'
              },
              {
                term: 'Tancament de correu formal',
                definition: '"Resto a la vostra disposició", "Cordialment," o "Atentament,".'
              }
            ],
            formulaOrExample: {
              label: 'Ús correcte de connectors',
              content: 'Causa: perquè / ja que · Conseqüència: per tant / doncs · Contrast: però / tanmateix',
              isCode: false
            },
            commonPitfall: 'Utilitzar "doncs" amb valor causal ("No vinc doncs estic malalt" → error molt estès).'
          },
          exercises: [
            {
              id: 'cat-u4-l4-e1',
              type: 'multiple-choice',
              prompt: 'En quina frase el connector "doncs" està emprat CORRECTAMENT amb valor consecutiu?',
              options: [
                'Ja has acabat totes les lliçons; doncs ara pots fer la prova de síntesi.',
                'No vaig venir ahir doncs tenia febre.',
                'Estudio molt doncs vull aprovar l’examen.',
                'M’agrada el cafè doncs és amarg.'
              ],
              correctIndex: 0,
              explanation:
                '"Doncs" equival a "per consegüent / llavors", mai a "perquè".'
            },
            {
              id: 'cat-u4-l4-e2',
              type: 'fill-blank',
              prompt: 'Tria el connector causal adequat per substituir l’ús incorrecte de "doncs".',
              before: 'Ajornem la sortida de camp ',
              after: ' s’acosta una borrasca forta.',
              choices: ['ja que', 'doncs', 'tanmateix', 'per tant'],
              correctChoice: 'ja que',
              explanation:
                '"Ja que", "atès que" i "perquè" introdueixen causes.'
            },
            {
              id: 'cat-u4-l4-e3',
              type: 'token-builder',
              prompt: 'Construeix un paràgraf breu coherent unint dues idees contrastades.',
              instruction: 'Ordena les peces.',
              tokens: ['El', 'temari', 'és', 'dens;', 'tanmateix,', 'els', 'exercicis', 'el', 'fan', 'molt', 'clar.'],
              correctSequence: ['El', 'temari', 'és', 'dens;', 'tanmateix,', 'els', 'exercicis', 'el', 'fan', 'molt', 'clar.'],
              separator: ' ',
              explanation:
                '"Tanmateix" (sinònim formal de "no obstant això") va separat per puntuació forta i coma.'
            },
            {
              id: 'cat-u4-l4-e4',
              type: 'matching',
              prompt: 'Relaciona cada connector amb la seva funció discursiva.',
              pairs: [
                { id: 'cn1', left: 'En primer lloc / Tot seguit', right: 'Estructurar i ordenar idees' },
                { id: 'cn2', left: 'Per tant / Així doncs', right: 'Indicar conseqüència lògica' },
                { id: 'cn3', left: 'Tanmateix / Això no obstant', right: 'Introduir un contrast o objecció' },
                { id: 'cn4', left: 'És a dir / En altres paraules', right: 'Reformular o aclarir un concepte' }
              ],
              explanation:
                'Aquests connectors eleven immediatament la qualitat de qualsevol redacció o exposició oral.'
            }
          ]
        }
      ]
    }
  ]
};
