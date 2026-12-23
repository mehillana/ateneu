# Ateneu

Plataforma d'aprenentatge interactiu amb rigor de curs universitari, estructurada en càpsules progressives tipus Duolingo. Tota la interfície i el contingut acadèmic són en català, amb tipografia **Google Sans**, disseny lliure d'imatges ornamentals i persistència íntegra en local (`localStorage`).

## Assignatures incloses

Cada curs equival a **9 crèdits ECTS** i s'organitza en **4 unitats didàctiques × 4 lliçons (16 lliçons i 64 exercicis per assignatura · 80 lliçons i 320 exercicis en total)**:

| Codi | Assignatura | Àmbit | Contingut principal |
| :--- | :--- | :--- | :--- |
| `GAST-204` | **Cuina Intermèdia i Avançada** | Ciències Gastronòmiques | Termodinàmica culinària, reacció de Maillard, emulsions, fons, coccions precises, masses fermentades i fermentació |
| `FIL-101` | **Català A1 Complet** | Filologia Catalana | Fonètica, pronoms febles, apostrofació, present d'indicatiu i perifràstic, temps del passat i pragmàtica comunicativa |
| `ENG-310` | **Programació Integrativa: TypeScript, HTML i CSS** | Enginyeria Web | HTML5 semàntic, accessibilitat WCAG, Grid i Flexbox, especificitat CSS, tipatge estricte en TypeScript, genèrics i asincronia |
| `MUS-215` | **Producció Musical: Acústica, Síntesi, Mescla i Màster** | Tecnologia Musical | Acústica i dBFS, síntesi subtractiva/FM, síntesi sonora en temps real, compressió dinàmica, mescla i masterització LUFS |
| `GEO-240` | **Climatologia: Dinàmica Atmosfèrica, Oceans i Canvi Global** | Ciències de la Terra | Balanç radiatiu i albedo, circulació atmosfèrica i Coriolis, termohalina oceànica, cicles del carboni i modelització climàtica |

## Funcionalitats principals

- **Fitxa de càtedra prèvia a cada lliçó**: resum teòric rigorós, conceptes clau, fórmules o exemples de codi i secció d'errors freqüents (*Pitfalls*), accessible també com a guia desplegable durant la sessió.
- **Cinc modalitats d'exercicis**: elecció múltiple conceptual, construcció seqüencial de tokens/codi, emparellament de conceptes, emplenament de buits sintàctics i **laboratoris interactius** (reacció de Maillard, filtre passa-baix amb síntesi Web Audio, balanç radiatiu/albedo, Flexbox en viu i validador d'apostrofació).
- **Ruta guiada i Temari obert**: progressió seqüencial unitat per unitat o mode d'oient universitari per accedir directament a qualsevol lliçó del pla docent.
- **Quadern d'apunts i glossari**: temari complet, glossari tècnic amb cerca instantània, bibliografia recomanada i bloc de notes per assignatura exportable en format `.md`.
- **Repàs d'errades i sistemes d'avaluació**: cua de repàs espaiat amb exercicis fallats, sistema de cors recuperables, objectiu diari d'XP i ratxa d'estudi.
- **Persistència 100 % local**: totes les dades es desen al navegador sota la clau `ateneu_university_progress_v1` sense requerir cap compte ni servidor extern.

## Instal·lació com a PWA

L'aplicació inclou suport complet de **Progressive Web App (PWA)** per instal·lar-se en escriptori, Android i iOS/iPadOS i funcionar sense connexió:

- `public/manifest.webmanifest` — Manifest Web App (`display: "standalone"`, tema `#0f172a`, idioma `ca`).
- `public/icon.svg` — Icona vectorial d'alta resolució per a navegadors moderns.
- `public/pwa-192x192.png`, `public/pwa-512x512.png`, `public/pwa-maskable-512x512.png` i `public/apple-touch-icon.png` — Icones PNG estàndard, *maskable* i compatibles amb Safari iOS.
- Service Worker amb *precaching* automàtic de l'aplicació i memòria cau per a fonts Google Fonts (`vite-plugin-pwa`), botó d'instal·lació integrat a la barra superior i indicador de mode fora de línia.

## Desenvolupament local

```bash
# Instal·lar dependències
npm install

# Iniciar el servidor de desenvolupament (port 3000)
npm run dev

# Comprovar tipus TypeScript
npm run lint

# Generar la compilació de producció (dist/)
npm run build
```

## Tecnologies

- **React 19** + **TypeScript**
- **Vite** + **vite-plugin-pwa** (Workbox)
- **Tailwind CSS v4**
- **Lucide React**
- **Web Audio API** (per al laboratori de síntesi sonora)

## Llicència

[GNU GPL v3 o posterior](LICENSE). Pots fer servir, estudiar, modificar i compartir Ateneu, sempre que les versions modificades també siguin lliures amb la mateixa llicència.
