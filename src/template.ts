/** Indice dei template: i master da cui si parte per produrre un materiale ricorrente. */
export type Template = {
  slug: string;              // anteprime in public/brand/template/<slug>-<n>.jpg
  pagine: number;
  titolo: string;
  segmento: 'ortofrutta' | 'carni' | 'agrozoo' | 'corporate';
  formato: string;
  strumento: 'Canva' | 'HTML → Elementor' | 'Illustrator' | 'Illustrator · Canva' | 'HTML · Illustrator · Canva';
  sorgente: string;          // id del design Canva o percorso del file
  link: string;              // apre il file: design Canva, anteprima online o zip in brand/download/
  uso: string;
  regole: string[];
  produzione?: string;       // come si fa un nuovo esemplare
};

export const famiglie: { gruppo: string; testo: string; voci: Template[] }[] = [
  {
    gruppo: 'Stampa',
    testo: 'Schede e volantini che escono dal mangimificio e dai punti vendita. Formato A5 o A4 a 300 dpi, testi editabili, nessun elemento bloccato.',
    voci: [
      {
        slug: 'scheda-a5', pagine: 1, segmento: 'agrozoo',
        titolo: 'Scheda prodotto A5', formato: 'A5 · 1748 × 2480 px · 1 pagina',
        strumento: 'Canva', sorgente: 'DAHUuSaBLGY', link: 'https://www.canva.com/d/tMSrsT39-UWT8Lj',
        uso: 'Un prodotto Meridoro: fieni, foraggi, mangimi, pellet, integratori.',
        regole: [
          'Testi tutti in campagna; oro solo per cornici, barre e banda vantaggi.',
          'Fondo sabbia, riquadri bianchi, piede campagna al vivo con i contatti.',
          'Fredoka One per i titoli, Roboto per i testi, come la brochure originale.',
          'Testi del documento tecnico riportati alla lettera: i valori non si arrotondano.',
        ],
        produzione: 'Si duplica il master, non si modifica. La skill «schede-prodotto-a5» lo riempie e misura gli ingombri.',
      },
      {
        slug: 'scheda-linea', pagine: 2, segmento: 'agrozoo',
        titolo: 'Scheda linea A5', formato: 'A5 · più pagine',
        strumento: 'Canva', sorgente: 'DAHVcvAKCvo', link: 'https://www.canva.com/d/K_0rTv7uzorGodm',
        uso: 'Una linea di più prodotti (es. miscele da cortile, Fiberfeed): introduzione più una scheda per tipologia.',
        regole: [
          'Prima pagina: presentazione della linea e delle tipologie a confronto.',
          'Pagine successive: ingredienti, valori nutrizionali in tabella, formati, istruzioni.',
          'Valori nutrizionali senza unità, con la nota «(% sul tal quale)».',
          'Ogni testo riusa un elemento esistente della pagina: un testo aggiunto nasce nel font di default.',
        ],
        produzione: 'Master da non toccare: si lavora sempre su una copia. Anche questo passa dalla skill.',
      },
      {
        slug: 'scheda-linea-a4', pagine: 2, segmento: 'agrozoo',
        titolo: 'Scheda linea A4', formato: 'A4 · 2480 × 3508 px · fronte e retro',
        strumento: 'Canva', sorgente: 'DAHZyRSYwJI', link: 'https://www.canva.com/d/wTyxcKTFpUsDCOM',
        uso: 'La scheda linea quando serve il foglio A4 da stampare: stessa impaginazione dell’A5, ingrandita del 41,6%.',
        regole: [
          'Stessa griglia, stessi colori e stesse regole della scheda linea A5: cambia solo la scala.',
          'Corpi in pixel della tela A4: titoli di sezione 79, titoli delle card 62, testo 48, tabelle 45, piede 38.',
          'Fronte: presentazione e punti di forza. Retro: ingredienti, valori, formato, istruzioni e piede con i contatti.',
          'Ogni testo riusa un elemento esistente della pagina: un testo aggiunto nasce nel font di default.',
        ],
        produzione: 'Nato dal resize Canva del master A5 e riallineato a mano sul registro A5. Si duplica, non si modifica.',
      },
      {
        slug: 'locandina-campagna-a4', pagine: 1, segmento: 'carni',
        titolo: 'Locandina di campagna A4', formato: 'A4 · 210 × 297 mm + 3 mm di abbondanza · CMYK',
        strumento: 'Illustrator', sorgente: 'Produttori Arborea/Rosso Pregio/Locandina A4 Come ti pare e brace/',
        link: 'https://alessiogranella.github.io/produttori-arborea-design-system/brand/template/locandina-campagna-a4.pdf',
        uso: 'Il post 4:5 di una campagna portato sul foglio A4 da stampare, con il QR verso la pagina del marchio (qui Rossopregio, «Come ti pare e brace»).',
        regole: [
          'Si ricompone dai livelli del post, con le stesse proporzioni: la larghezza del post diventa la larghezza al vivo (216 mm).',
          'Lo spazio in più dell’A4 va in basso, sul fondo allungato col suo rosso pieno: lì stanno il QR e l’endorser centrato.',
          'Titolo in Fredoka Medium, testo in Fredoka Regular, bianchi; marchio di segmento in testa, endorser in piede.',
          'QR vettoriale nero 100 K su tassello bianco squadrato, allineato al testo, senza scritte accanto.',
          'Pagina 216 × 303 mm con TrimBox sul rifilo; CMYK, copertura massima sotto il 300%.',
        ],
        produzione: 'build.py fa il PDF di stampa (PyMuPDF + Ghostscript CMYK), build_ai.py il file Illustrator editabile a livelli (Sfondo, Mano, Titolo, Forchetta e bistecca, Testo, Marchi, QR Code). Per un’altra campagna si cambiano livelli, testi e URL del QR.',
      },
      {
        slug: 'pagina-sartiglia', pagine: 1, segmento: 'agrozoo',
        titolo: 'Pagina pubblicitaria libretto (Sartiglia)', formato: '135 × 195 mm + 3 mm di abbondanza · CMYK',
        strumento: 'Illustrator · Canva', sorgente: 'Produttori Arborea/Meridoro/Pagina Sartiglia/',
        link: 'brand/download/template-pagina-sartiglia-meridoro.zip',
        uso: 'La pagina Meridoro «La buona crescita» nei libretti di eventi (Sartiglia di Oristano): il prodotto in confezione e il QR verso la sua pagina sul sito (qui FiberFeed).',
        regole: [
          'Logo Meridoro carne in testa, titolo in Fredoka Medium campagna su due righe strette; la mano col mangime sale fin sotto il titolo e i fili passano davanti a «crescita».',
          'Paragrafo in Fredoka Regular campagna, centrato su tre righe, subito sotto la mano sul paesaggio inciso.',
          'In basso come la patella Primoverde GDO Week: la confezione grande a sinistra, a destra in colonna l’endorser Produttori Arborea e sotto il QR largo quanto il logo.',
          'QR vettoriale campagna su quadrato bianco ad angoli vivi, senza scritte accanto; si prova la lettura sul file finale.',
          'La confezione appoggia sul prato con un’ombra di contatto che segue la base, mai staccata.',
        ],
        produzione: 'In Meridoro/Pagina Sartiglia/lavoro: build.py fa il PDF piatto, livelli.py separa i livelli (fondo ripulito da testi e loghi, mangime davanti, ombra, QR) e crea_ai.jsx monta il file Illustrator a livelli e il PDF a testi vivi da caricare in Canva. Per un altro prodotto si cambiano confezione e URL del QR.',
      },
      {
        slug: 'volantino-a5', pagine: 2, segmento: 'corporate',
        titolo: 'Volantino promo punto vendita', formato: 'A5 · fronte e retro',
        strumento: 'Canva', sorgente: 'DAHWrq-vgMA', link: 'https://www.canva.com/d/dnQj0oiD3hLDKJC',
        uso: 'Le offerte quindicinali dello spaccio: fronte ortofrutta Primoverde, retro carni.',
        regole: [
          'Periodo di validità in testa, in maiuscolo, sempre visibile.',
          'Una card per prodotto: foto scontornata o in cerchio, nome, prezzo pieno barrato, prezzo promo.',
          'Il colore della faccia segue i prodotti: verde pieno per l’ortofrutta, accenti carne per le carni.',
          'Prezzi in formato italiano: «€ 0,80 al kg».',
        ],
        produzione: 'Si duplica l’ultima quindicina e si sostituiscono date, foto e prezzi.',
      },
    ],
  },
  {
    gruppo: 'Social',
    testo: 'Tela 4:5 (1080 × 1350) per feed e caroselli, 9:16 per le storie. Il marchio di segmento in piede, l’endorser Produttori Arborea in chiusura.',
    voci: [
      {
        slug: 'caso-cliente', pagine: 7, segmento: 'agrozoo',
        titolo: 'Carosello caso cliente', formato: '4:5 · 1080 × 1350 · 7 slide',
        strumento: 'Canva', sorgente: 'DAHBwbLeZaE', link: 'https://www.canva.com/d/YxhyaVd8d0leiS0',
        uso: 'I risultati di un’azienda socia o cliente seguita da Meridoro: produzione, fertilità, redditività.',
        regole: [
          'Slide 1: foto delle persone in stalla, bollino oro con nome dell’azienda e «Azienda socia» o «Azienda cliente».',
          'Una slide per indicatore, con il numero grande dentro un cerchio oro o sabbia.',
          'Alternanza di fondi: foto di stalla, oro pieno, campagna nella forma seme.',
          'Ultima slide: «Il valore del lavoro di squadra», contatti dell’ufficio commerciale, endorser.',
          'I dati sono dell’azienda e vanno datati («Dati di gennaio/febbraio 2026»).',
        ],
        produzione: 'Si duplica l’ultimo caso pubblicato. Ne esistono già una decina, uno per azienda.',
      },
      {
        slug: 'carosello-filiera', pagine: 7, segmento: 'agrozoo',
        titolo: 'Carosello di racconto', formato: '4:5 · 1080 × 1350 · 7 slide',
        strumento: 'Canva', sorgente: 'DAHWH58wLTo', link: 'https://www.canva.com/d/DDawycuK9Hbd26f',
        uso: 'Raccontare un processo o una filiera (qui la Filiera Foraggera) in sequenza.',
        regole: [
          'Fondi alternati oro e campagna, con la texture delle foglie in trasparenza.',
          'Titolo in Fredoka maiuscolo in alto a sinistra, sempre nella stessa posizione.',
          'Le foto entrano nella forma seme o in cerchio, mai a rettangolo vivo.',
          'Il logo Meridoro chiude ogni slide in piede; l’ultima ha i contatti e l’endorser.',
        ],
      },
      {
        slug: 'post-4x5', pagine: 1, segmento: 'ortofrutta',
        titolo: 'Post singolo di campagna', formato: '4:5 · 1080 × 1350',
        strumento: 'Canva', sorgente: 'DAHUsFhPBDA', link: 'https://www.canva.com/d/ef7wdKE9qbCYwQr',
        uso: 'Il post di una campagna Primoverde («Cogli l’ottimo»): un prodotto, una frase.',
        regole: [
          'Fondo verde con il paesaggio illustrato delle campagne.',
          'Il soggetto scontornato rompe il titolo: è la mano con il prodotto, non il pack.',
          'Logo Primoverde in testa, endorser in piede.',
          'Fredoka va scelto a mano in Canva: il connettore non imposta la famiglia.',
        ],
      },
      {
        slug: 'post-prodotto', pagine: 2, segmento: 'ortofrutta',
        titolo: 'Post prodotto', formato: '4:5 · 1080 × 1350',
        strumento: 'Canva', sorgente: 'DAHYKB_R-6w', link: 'https://www.canva.com/d/qJzOsH1XlIU5hth',
        uso: 'Un prodotto Primoverde nel suo pack, ambientato: patate in cucina, insalate in cucina, angurie in spiaggia.',
        regole: [
          'Foto a tutta pagina: il pack al centro della metà alta, alto circa metà della tela, sfondo sfocato.',
          'Sfumatura verde campagna #00492A da trasparente a y 620 fino al pieno a y 1230.',
          'Titolo in Fredoka Bold bianco, maiuscolo, centrato, su 2 o 3 righe; l’ultima finisce 115 px sopra il bordo.',
          'Il testo sta sempre sul verde, mai sulla foto. Niente logo: il marchio lo porta il pack.',
          'Due famiglie di testo: prodotto + promessa («Doppio ciclo, doppia bontà») o claim di marca.',
        ],
        produzione: 'crea_post.py in Primo Verde/Templates/Post prodotto/ fa PNG e PDF a livelli (sempre PDF, mai PPTX). In Canva si duplica il post e si cambiano foto e titolo; il secondo esempio è DAHYKI7-DK0 (patate).',
      },
      {
        slug: 'avviso-storia', pagine: 1, segmento: 'corporate',
        titolo: 'Avviso alla clientela', formato: '9:16 · storia',
        strumento: 'Canva', sorgente: 'DAG8aKYQ_8o', link: 'https://www.canva.com/d/krEzWneKTtjhffp',
        uso: 'Chiusure, cambi d’orario, comunicazioni di servizio dei punti vendita.',
        regole: [
          'Fondo sabbia, titolo in pomodoro, testo in campagna.',
          'Le icone di prodotto con il loro stelo fanno da cornice in alto e in basso.',
          'Una comunicazione per storia: giorno, punto vendita, motivo.',
        ],
      },
    ],
  },
  {
    gruppo: 'Pubblicità online',
    testo: 'Banner display per testate e concessionarie. Si consegnano JPG leggeri a misura reale e @2×; i livelli aperti vivono in Illustrator e in Canva.',
    voci: [
      {
        slug: 'banner-300x500', pagine: 1, segmento: 'ortofrutta',
        titolo: 'Banner 300×500 di campagna', formato: 'Web · 300 × 500 px (+ @2× 600 × 1000)',
        strumento: 'HTML · Illustrator · Canva', sorgente: 'Primo Verde/Templates/Banner 300x500/',
        link: 'brand/download/template-banner-300x500.zip',
        uso: 'Un prodotto Primoverde della campagna «Cogli l’ottimo» con il suo packaging, cliccabile verso la pagina del marchio (primo uso: Casteddu Online, patate).',
        regole: [
          'Composizione presa dalla patella GDO Week: paesaggio illustrato su verde, campagna in basso.',
          'La mano con il prodotto rompe il titolo: due dita passano sopra «Cogli l’ottimo».',
          'Logo Primoverde centrato in testa; paragrafo centrato in Fredoka Regular 12,5 px.',
          'Il packaging sta in basso a sinistra; endorser Produttori Arborea a destra, sopra il pulsante «Scopri di più».',
          'Niente QR e niente dicitura UE nel formato web.',
        ],
        produzione: 'Si copia la cartella del master e si lanciano build.py, esporta_livelli.py, crea_svg.py e crea_pdf_canva.py: escono JPG/PNG, l’SVG per Illustrator e il PDF a livelli da importare in Canva (istruzioni nel README).',
      },
    ],
  },
  {
    gruppo: 'Web',
    testo: 'Modelli esecutivi per produttoriarborea.it. Ogni blocco corrisponde a un widget Elementor nativo, così il sito si ricostruisce dall’editor senza plugin.',
    voci: [
      {
        slug: 'pagina-prodotto', pagine: 2, segmento: 'agrozoo',
        titolo: 'Pagina prodotti di marchio', formato: 'Pagina web · contenitore 1140 px',
        strumento: 'HTML → Elementor', sorgente: 'Produttori Arborea/sito/', link: 'https://alessiogranella.github.io/produttori-arborea-pagine-prodotto/',
        uso: 'Il catalogo di un marchio sul sito (Meridoro, Primoverde): linee, schede prodotto, brochure.',
        regole: [
          'Hero a due colonne, fascia di quattro contatori, griglia di image box, fisarmonica per i dettagli.',
          'Pulsanti maiuscoli, bordo 3 px, raggio 50 px, come il kit del sito.',
          'I pack scontornati stanno liberi sulla scheda: niente cerchio, niente bordo.',
          'Header e footer non si ricostruiscono: la pagina eredita quelli in linea.',
        ],
        produzione: 'La mappa blocco → widget è in sito/LEGGIMI.md.',
      },
    ],
  },
];
