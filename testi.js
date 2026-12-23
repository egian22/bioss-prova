/* =====================================================================
   TESTI DEL SITO BiòSS
   ---------------------------------------------------------------------
   Qui ci sono TUTTI i testi del sito, in italiano, in inglese e in tedesco.

   COME MODIFICARE UN TESTO
   1. Apri questo file con il Blocco note (tasto destro > Apri con > Blocco note).
   2. Cerca il testo da cambiare (Ctrl+F).
   3. Ogni testo ha questa forma:

        T("nome",
          `testo in italiano`,
          `testo in inglese`,
          `testo in tedesco`);

      Cambia solo quello che sta tra i due accenti gravi ` `.
      Apostrofi e virgolette si possono usare liberamente.
      NON cancellare gli accenti gravi, le virgole, le parentesi né il nome.
   4. Salva (Ctrl+S) e ricarica la pagina nel browser (Ctrl+F5).

   PICCOLI TRUCCHI
   - per andare a capo dentro un testo:  <br>
   - per il corsivo:                     <em>parola</em>
   - se dopo una modifica un testo torna com'era prima, probabilmente è
     saltato un accento grave o una virgola: confronta con i testi vicini.

   Quando il sito sarà online, dopo le modifiche va ricaricato sul server
   solo questo file (testi.js).
   ===================================================================== */

window.TESTI = {};
function T(nome, it, en, de) { window.TESTI[nome] = [it, en, de]; }   // non toccare questa riga


/* ---------- FOTO DA INSTAGRAM (sezione @bioss.wine) ----------
   Per mostrare sul sito le ultime foto pubblicate su Instagram:
   1. create un feed gratuito su https://behold.so collegando @bioss.wine
      (scegliete un feed di tipo "JSON");
   2. Behold vi dà un indirizzo tipo https://feeds.behold.so/AbC123xyz
   3. incollatelo qui sotto tra le virgolette, salvate e ricaricate il sito.
   Finché resta vuoto, il sito mostra le foto scelte da noi. */
window.INSTAGRAM_FEED = "ZN7IlzGamH3bfXdBpGPf";   // feed Behold di @bioss.wine

// quante foto mostrare (4 = una riga sul computer, 8 = due righe)
window.INSTAGRAM_FOTO = 4;


/* ---------- COMPORTAMENTO DEL LOGO IN APERTURA ----------
   "bruno"       = come bruno.co: logo piccolo al centro che scorre via con la pagina;
                   la testata sparisce scorrendo giù e ricompare tornando su
   "scorrimento" = il logo sale e si rimpicciolisce fino a posarsi nella testata */
window.LOGO_STILE = "bruno";

/* ---------- LOGO AL CENTRO DELLA PAGINA DI APERTURA ----------
   "icona"        = solo l'icona a spirale
   "icona-bioss"  = icona + scritta BiòSS (senza "Le bollicine di Castelvetro")
   "icona-bioss-bollicine" = come "icona-bioss", poi "Le bollicine di Castelvetro" esce da sotto BiòSS
   "completo"     = icona + BiòSS + "Le bollicine di Castelvetro" */
window.INTRO_RACCONTO = false;   /* PROVA: true = apertura lunga in sei momenti (il tempo crea, affina, cambia…); false = apertura breve */
window.LOGO_APERTURA = "verticale";   /* PROVA: BiòSS sopra il marchio (prima "icona-bioss-bollicine") */

/* ---------- RIPETIZIONE DELL'ANIMAZIONE DI APERTURA ----------
   0 = l'animazione parte a ogni visita
   7 = dopo averla vista, per 7 giorni il logo compare già composto (qualsiasi numero di giorni) */
window.INTRO_PAUSA_GIORNI = 0;

/* ---------- PRENOTAZIONE CON PAGAMENTO (pagina Degustazioni e visite) ----------
   Quando avrete il link di pagamento (es. SumUp), incollatelo qui tra le virgolette.
   Finché resta vuoto, il pulsante "Prenota la degustazione" apre i messaggi Instagram.
   Ora il pulsante apre la pagina di prenotazione SumUp Bookings. */
window.LINK_PRENOTAZIONE = "https://www.sumupbookings.com/bioss";

/* ---------- SFONDO DEL SITO ----------
   "carta"      = color carta caldo (com'era)
   "instagram"  = colore carta con venature leggerissime, come lo sfondo delle storie in evidenza */
window.SFONDO = "carta";



/* ---------- HOME · MENU E INTESTAZIONE ---------- */

T("skip",
  `Vai al contenuto`,
  `Skip to content`,
  `Zum Inhalt springen`);
T("nav.chi",
  `Chi siamo`,
  `About us`,
  `Über uns`);
T("nav.vini",
  `Vini`,
  `Wines`,
  `Weine`);
T("nav.menu",
  `Menu`,
  `Menu`,
  `Menü`);
T("nav.visite",
  `Prenota una visita`,
  `Book a visit`,
  `Besuch buchen`);
// pulsante per chiudere il menu sul telefono
T("nav.close",
  `Chiudi`,
  `Close`,
  `Schließen`);

/* ---------- HOME · PRIMA SCHERMATA (sotto il logo) ---------- */


/* ---------- HOME · VISIONE (le tre righe grandi e il testo sotto) ---------- */


/* ---------- HOME · CHI SIAMO (PROVA: Identità, Storia, Oggi, Domani; testi non definitivi) ---------- */
T("id.1h",
  `Creazione`,
  `Creation`,
  `Kreation`);
T("id.2h",
  `Rigorosamente autoctoni`,
  `Strictly native`,
  `Streng autochthon`);
T("id.2p",
  `Vinifichiamo solo i nostri vitigni autoctoni. In vigna sono in completa armonia con il terroir. In cantina sono la nostra sfida.`,
  `We vinify only our native grape varieties. In the vineyard they are in complete harmony with the terroir. In the cellar they are our challenge.`,
  `Wir vinifizieren nur unsere autochthonen Rebsorten. Im Weinberg stehen sie in vollkommener Harmonie mit dem Terroir. Im Keller sind sie unsere Herausforderung.`);
T("id.3h",
  `Metodo Classico`,
  `Metodo Classico`,
  `Metodo Classico`);
T("id.3p",
  `Creiamo solo Metodo Classico. Non seguiamo una moda, ma una vocazione. La nostra terra ha una profonda eredità di bolla: ne abbracciamo l'anima per evolverne la forma.`,
  `We create only Metodo Classico. We follow a calling, not a trend. Our land has a deep heritage of sparkling wine: we embrace its soul to evolve its form.`,
  `Wir erzeugen ausschließlich Metodo Classico. Nicht aus Mode, sondern aus Berufung. Schaumweine haben in unserer Region eine lange Tradition – wir bewahren ihre Seele und geben ihr eine neue Form.`);
T("id.5h",
  `Viticoltura biologica`,
  `Organic viticulture`,
  `Biologischer Weinbau`);
T("id.6h",
  `Autarchia l'unica via`,
  `Self-reliance, the only way`,
  `Selbstständigkeit, der einzige Weg`);
T("id.more", `Scopri chi siamo`, `Discover who we are`, `Mehr über uns`);
T("do.p",
  `Abbiamo appena iniziato.<br>Ampliamento infrastrutturale previsto.<br>Ampliamento della produzione.<br>Continua evoluzione e ricerca.<br>Ogni anno teniamo in parallelo delle piccole produzioni pilota per guidare le scelte del futuro.`,
  `We have only just begun.<br>An expansion of our facilities is planned.<br>An increase in production.<br>Continuous evolution and research.<br>Every year we run small pilot productions in parallel, to guide the choices of the future.`,
  `Wir haben gerade erst begonnen.<br>Ein Ausbau der Infrastruktur ist geplant.<br>Eine Steigerung der Produktion.<br>Ständige Weiterentwicklung und Forschung.<br>Jedes Jahr führen wir parallel kleine Pilotproduktionen, um die Entscheidungen der Zukunft zu lenken.`);


/* ---------- HOME · I SETTE VALORI ---------- */



/* ---------- HOME · VINI (sezione della home) ---------- */

T("wi.diff",
  `La differenza BiòSS`,
  `The BiòSS difference`,
  `Der BiòSS-Unterschied`);
T("wi.parcel",
  `Particella`,
  `Parcel`,
  `Parzelle`);
T("wi.t1",
  `Blanc de blancs · pas dosé`,
  `Blanc de blancs · pas dosé`,
  `Blanc de Blancs · pas dosé`);
T("wi.g1",
  `Trebbiano Modenese e Trebbiano di Spagna`,
  `Trebbiano Modenese and Trebbiano di Spagna`,
  `Trebbiano Modenese und Trebbiano di Spagna`);
T("wi.more",
  `Scopri il vino`,
  `Discover the wine`,
  `Den Wein entdecken`);
T("wi.t2",
  `Blanc de noirs · pas dosé`,
  `Blanc de noirs · pas dosé`,
  `Blanc de Noirs · pas dosé`);
T("wi.g2",
  `Lambrusco Grasparossa`,
  `Lambrusco Grasparossa`,
  `Lambrusco Grasparossa`);
T("wi.t3",
  `Rosé nature · pas dosé`,
  `Rosé nature · pas dosé`,
  `Rosé nature · pas dosé`);
T("wi.g4",
  `Lambrusco di Sorbara`,
  `Lambrusco di Sorbara`,
  `Lambrusco di Sorbara`);
T("wi.parcels",
  `Due particelle`,
  `Two parcels`,
  `Zwei Parzellen`);
T("wi.g5",
  `Lambrusco Grasparossa e Lambrusco di Sorbara`,
  `Lambrusco Grasparossa and Lambrusco di Sorbara`,
  `Lambrusco Grasparossa und Lambrusco di Sorbara`);
T("wi.fab",
  `Metodo FAB`,
  `FAB method`,
  `FAB-Methode`);
T("wi.t6",
  `Fermentato e affinato in bottiglia`,
  `Fermented and aged in the bottle`,
  `In der Flasche vergoren und gereift`);
T("wi.g6",
  `Lambrusco Grasparossa`,
  `Lambrusco Grasparossa`,
  `Lambrusco Grasparossa`);

/* ---------- HOME · VISITE E DEGUSTAZIONI ---------- */


/* ---------- LE NOSTRE SCELTE (prima dei vini) ---------- */
T("sc.eye",
  `Le nostre scelte`,
  `Our choices`,
  `Unsere Entscheidungen`);
T("sc.2p",
  `<p>Non aggiungiamo zuccheri al dosaggio finale. Per noi lo zero dosaggio non è una moda, è una scelta precisa: lasciare che il vino si presenti schietto, nudo, e che il nostro lavoro affiori nei dettagli, come una trama di luce sulla pelle.</p><p>L’equilibrio che cerchiamo prende forma prima, non in un ultimo tocco di dolcezza: in vigna, nella scelta del giorno di raccolta, alla pressa e nel lavoro in cantina. Ogni decisione prepara la successiva, fino all’affinamento sui lieviti. È lì che mettiamo alla prova sensibilità e competenza, perché il carattere del vino incontri il piacere del sorso.</p>`,
  `<p>We add no sugar at the final dosage. For us zero dosage isn’t a trend, it’s a deliberate choice: to let the wine show itself frank and naked, and let our work surface in the details, like a weave of light on skin.</p><p>The balance we look for is built long before, not with a final touch of sweetness: in the vineyard, in choosing the day to pick, at the press and in our work in the cellar. Each decision sets up the next, right up to ageing on the lees. That is where we put our sensitivity and skill to the test, so that the character of the wine meets the pleasure of the sip.</p>`,
  `<p>Bei der Dosage geben wir keinen Zucker hinzu. Pas dosé ist für uns keine Mode, sondern eine bewusste Entscheidung: Der Wein soll sich unverstellt und pur zeigen, und unsere Arbeit soll in den Details hervortreten – wie Licht, das auf der Haut spielt.</p><p>Die Balance, die wir suchen, entsteht lange vorher, nicht durch einen letzten Hauch Süße: im Weinberg, bei der Wahl des Lesetags, an der Presse und bei der Arbeit im Keller. Jede Entscheidung bereitet die nächste vor, bis hin zum Hefelager. Dort stellen wir Gespür und Können auf die Probe, damit Charakter und Trinkfreude zusammenfinden.</p>`);
T("sc.motto",
  `Un anno solo. Nessuna aggiunta. Nessuna correzione. Nessuna scorciatoia.`,
  `One vintage. No additions. No corrections. No shortcuts.`,
  `Ein Jahrgang. Keine Zusätze. Keine Korrekturen. Keine Kompromisse.`);
T("vi.1h",
  `In vigna`,
  `In the vineyard`,
  `Im Weinberg`);
T("vi.1p",
  `Una passeggiata tra i filari di Grasparossa e Trebbiano, sulle colline di Castelvetro.`,
  `A walk among the rows of Grasparossa and Trebbiano, on the hills of Castelvetro.`,
  `Ein Spaziergang zwischen den Rebzeilen von Grasparossa und Trebbiano auf den Hügeln von Castelvetro.`);
T("vi.2h",
  `In cantina`,
  `In the cellar`,
  `Im Keller`);
T("vi.2p",
  `Dove le bottiglie riposano sui lieviti e dove facciamo a mano remuage e dégorgement.`,
  `Where the bottles rest on the lees and where we riddle and disgorge by hand.`,
  `Wo die Flaschen auf der Hefe ruhen und wo wir von Hand rütteln und degorgieren.`);
T("vi.3h",
  `Nel bicchiere`,
  `In the glass`,
  `Im Glas`);
T("vi.3p",
  `La degustazione dei nostri Metodo Classico, particella per particella.`,
  `A tasting of our Metodo Classico, parcel by parcel.`,
  `Eine Verkostung unserer Metodo-Classico-Weine, Parzelle für Parzelle.`);
T("vi.call",
  `Chiama +39 335 737 4872`,
  `Call +39 335 737 4872`,
  `Anrufen +39 335 737 4872`);
T("vi.mail",
  `Scrivici una email`,
  `Send us an email`,
  `Schreibt uns eine E-Mail`);
T("vi.indirizzo",
  `Via Rolda 89/b, 41014 Castelvetro di Modena (MO)`,
  `Via Rolda 89/b, 41014 Castelvetro di Modena (MO)`,
  `Via Rolda 89/b, 41014 Castelvetro di Modena (MO), Italien`);

/* ---------- PAGINA DEGUSTAZIONI E VISITE (visite.html) ---------- */
T("vp.back",
  `← Torna al sito`,
  `← Back to the site`,
  `← Zurück zur Website`);
T("vp.h",
  `Degustazioni e visite`,
  `Tastings and visits`,
  `Besuch & Weinprobe`);
T("vp.p",
  `Vi accogliamo su prenotazione in cantina, sulle colline di Castelvetro di Modena.`,
  `Our cellar door is open by appointment, on the hills of Castelvetro di Modena.`,
  `Besucht uns im Weingut, in den Hügeln von Castelvetro di Modena – meldet euch einfach vorher an.`);
T("vp.o1h",
  `Degustazione`,
  `Tasting`,
  `Verkostung`);
T("vp.o1price",
  `20 €`,
  `€20`,
  `20 €`);
T("vp.o1incl",
  `2 vini e qualcosa da sgranocchiare`,
  `2 wines and something to nibble on`,
  `2 Weine und etwas zum Knabbern`);
T("vp.inf.1",
  `<strong>Durata</strong> 1 ora`,
  `<strong>Duration</strong> 1 hour`,
  `<strong>Dauer</strong> 1 Stunde`);
T("vp.inf.2",
  `<strong>Quando</strong> Tutti i giorni, 9–18, su prenotazione`,
  `<strong>When</strong> Every day, 9am–6pm, by appointment`,
  `<strong>Wann</strong> Täglich 9–18 Uhr, nach Voranmeldung`);
T("vp.inf.3",
  `<strong>Lingue</strong> Italiano, inglese, tedesco`,
  `<strong>Languages</strong> Italian, English, German`,
  `<strong>Sprachen</strong> Italienisch, Englisch, Deutsch`);
T("vp.inf.4",
  `<strong>Persone</strong> Minimo 2. Per gruppi di più di 8 persone scriveteci o chiamateci.`,
  `<strong>Group size</strong> Minimum 2. For groups of more than 8, email or call us.`,
  `<strong>Personen</strong> Mindestens 2. Für Gruppen ab 9 Personen schreibt uns oder ruft uns an.`);
T("vp.cta",
  `Prenota la degustazione`,
  `Book the tasting`,
  `Verkostung buchen`);
T("vp.canc.h",
  `Cancellazioni`,
  `Cancellations`,
  `Stornierung`);
T("vp.canc.1",
  `Rimborso completo in caso di cancellazione almeno 48 ore prima.`,
  `Full refund for cancellations at least 48 hours before.`,
  `Volle Rückerstattung bei Stornierung mindestens 48 Stunden vorher.`);
T("vp.canc.2",
  `Nessun rimborso nel caso di cancellazione meno di 48 ore prima o mancata presentazione.`,
  `No refund for cancellations less than 48 hours before, or no-shows.`,
  `Keine Rückerstattung bei Stornierung weniger als 48 Stunden vorher oder Nichterscheinen.`);
T("vp.canc.3",
  `Su richiesta è possibile cambiare data.`,
  `On request, the date can be changed.`,
  `Auf Wunsch kann der Termin geändert werden.`);
T("vp.dove",
  `Dove siamo`,
  `Where we are`,
  `So findet ihr uns`);
T("vp.contatti",
  `Per informazioni`,
  `For information`,
  `Für Informationen`);

/* ---------- HOME · COME SERVIRE BiòSS ---------- */

T("se.h",
  `Come servire BiòSS`,
  `How to serve BiòSS`,
  `So serviert man BiòSS`);
T("se.1h",
  `6–8 °C`,
  `6–8 °C`,
  `6–8 °C`);
T("se.1",
  `Fresco, non ghiacciato: 20–30 minuti in un secchiello con acqua e ghiaccio. L'Affinato a 10–12 °C.`,
  `Chilled, not iced: 20–30 minutes in a bucket of water and ice. L’Affinato at 10–12 °C.`,
  `Gekühlt, nicht eiskalt: 20–30 Minuten in einem Kühler mit Wasser und Eis. L’Affinato bei 10–12 °C.`);
T("se.2h",
  `Tulipano`,
  `Tulip glass`,
  `Tulpenglas`);
T("se.2p",
  `Un bicchiere alto, panciuto, con l'apertura stretta: aromi e bollicine si esprimono meglio.`,
  `A tall glass with a round bowl and a narrow rim lets aromas and bubbles express themselves.`,
  `Ein hohes, bauchiges Glas mit enger Öffnung: So entfalten sich Aromen und Perlage am besten.`);
T("se.3h",
  `In due tempi`,
  `In two pours`,
  `In zwei Schritten`);
T("se.3p",
  `Prima poco, per sentire i profumi. Poi fino a due terzi del bicchiere.`,
  `A little first, to take in the aromas. Then up to two thirds of the glass.`,
  `Zuerst wenig, um die Aromen zu erfassen. Dann bis zu zwei Dritteln des Glases.`);
T("se.4h",
  `A mano`,
  `By hand`,
  `Von Hand`);
T("se.4p",
  `Lava i bicchieri con acqua calda e senza detersivo: salverai le bollicine.`,
  `Wash glasses in hot water without detergent: you will save the bubbles.`,
  `Gläser mit heißem Wasser ohne Spülmittel waschen: So bleibt die Perlage erhalten.`);

/* ---------- HOME · INSTAGRAM ---------- */

T("ig.p",
  `Vigna, cantina, annate ed eventi: la vita di BiòSS, giorno per giorno, è su Instagram.`,
  `From the vines to the cellar, from harvest to our events: everyday life at BiòSS, on Instagram.`,
  `Weinberg, Keller, Jahrgänge und Veranstaltungen: Das Leben bei BiòSS, Tag für Tag, auf Instagram.`);
T("ig.cta",
  `Seguici su Instagram`,
  `Follow us on Instagram`,
  `Folge uns auf Instagram`);

/* ---------- HOME · FOOTER (fondo pagina) ---------- */

T("ft.indirizzo",
  `BiòSS<br>Via Rolda 89/b<br>41014 Castelvetro di Modena (MO)`,
  `BiòSS<br>Via Rolda 89/b<br>41014 Castelvetro di Modena (MO)`,
  `BiòSS<br>Via Rolda 89/b<br>41014 Castelvetro di Modena (MO)`);
T("ft.resp",
  `Bevi responsabilmente`,
  `Drink responsibly`,
  `Genießen Sie verantwortungsvoll`);
T("ft.legal",
  `Azienda agricola semplice Filippo Gianaroli<br>P. IVA 02979890361`,
  `Azienda agricola semplice Filippo Gianaroli<br>VAT no. IT02979890361`,
  `Azienda agricola semplice Filippo Gianaroli<br>USt-IdNr. IT02979890361`);


/* ---------- PAGINE DEI VINI · testi uguali in tutte le pagine ---------- */

T("vino.zona",
  `Zona`,
  `Area`,
  `Gebiet`);
T("vino.alt",
  `Altitudine`,
  `Altitude`,
  `Höhe`);
T("vino.esp",
  `Esposizione`,
  `Exposure`,
  `Ausrichtung`);
T("vino.terr",
  `Terreno`,
  `Soil`,
  `Boden`);
T("vino.alle",
  `Allevamento`,
  `Training`,
  `Erziehung`);
T("vino.agri",
  `Agricoltura`,
  `Farming`,
  `Anbau`);
T("vino.dens",
  `Densità`,
  `Density`,
  `Pflanzdichte`);
T("vino.prod",
  `Produzione`,
  `Yield`,
  `Ertrag`);
T("vino.vend",
  `Vendemmia`,
  `Harvest`,
  `Lese`);
T("vino.vini",
  `Vinificazione`,
  `Winemaking`,
  `Vinifikation`);
T("vino.aff",
  `Affinamento`,
  `Ageing`,
  `Reifung`);
T("vino.resa",
  `Resa in mosto`,
  `Must yield`,
  `Mostausbeute`);
T("vino.alc",
  `Alcol`,
  `Alcohol`,
  `Alkohol`);
T("vino.dos",
  `Dosaggio`,
  `Dosage`,
  `Dosage`);
T("vino.temp",
  `Temperatura`,
  `Temperature`,
  `Temperatur`);
T("vino.form",
  `Formati`,
  `Sizes`,
  `Formate`);
T("vino.back",
  `← Tutti i vini`,
  `← All wines`,
  `← Alle Weine`);
T("vino.grapes",
  `Vitigni`,
  `Grapes`,
  `Rebsorten`);
T("vino.vineyard",
  `In vigna`,
  `In the vineyard`,
  `Im Weinberg`);
T("vino.cellar",
  `In cantina`,
  `In the cellar`,
  `Im Keller`);
T("vino.serve",
  `Servizio`,
  `Serving`,
  `Servieren`);
T("vino.visit",
  `Assaggialo in cantina`,
  `Taste it at the winery`,
  `Im Weingut verkosten`);
T("vino.pdf",
  `Scarica la scheda tecnica (PDF)`,
  `Download the technical sheet (PDF)`,
  `Technisches Datenblatt herunterladen (PDF)`);
T("vino.others",
  `Gli altri vini`,
  `The other wines`,
  `Die anderen Weine`);


/* ---------- PAGINA DEL VINO · 52/9 Blanc de Blancs ---------- */

// riga breve sotto la foto, nella lista 'Gli altri vini'
T("52-9.card",
  `Blanc de blancs`,
  `Blanc de blancs`,
  `Blanc de Blancs`);
// sopra il nome
T("52-9.parcel",
  `Particella`,
  `Parcel`,
  `Parzelle`);
// tipologia, sotto il nome
T("52-9.type",
  `Blanc de blancs · Pas dosé millesimato`,
  `Blanc de blancs · Pas dosé vintage`,
  `Blanc de Blancs · Pas dosé, Jahrgang`);
// testo di presentazione
T("52-9.intro",
  `Il nostro blanc de blancs: Trebbiano Modenese e Trebbiano di Spagna dalle colline calcaree e argillose di Castelvetro, esposte a est. È l'unico vino che vendemmiamo ad agosto, per tenere intatta l'acidità.`,
  `Our blanc de blancs: Trebbiano Modenese and Trebbiano di Spagna from the east-facing limestone and clay hills of Castelvetro. It is the only wine we harvest in August, to keep its acidity intact.`,
  `Unser Blanc de Blancs: Trebbiano Modenese und Trebbiano di Spagna von den nach Osten ausgerichteten Kalk- und Tonhügeln von Castelvetro. Es ist der einzige Wein, den wir im August lesen, um seine Säure unversehrt zu bewahren.`);
// profumi e gusto
T("52-9.notes",
  `Fiori bianchi, agrumi e frutta a polpa bianca. In bocca è leggero e vivace, con una mineralità fatta di acidità e salinità.`,
  `White flowers, citrus and white-fleshed fruit. Light and lively on the palate, with a minerality made of acidity and salinity.`,
  `Weiße Blüten, Zitrusfrüchte und weißfleischiges Obst. Am Gaumen leicht und lebendig, mit einer Mineralität aus Säure und Salzigkeit.`);
// Zona
T("52-9.zona",
  `Emilia, colline di Castelvetro di Modena`,
  `Emilia, hills of Castelvetro di Modena`,
  `Emilia, Hügel von Castelvetro di Modena`);
// Altitudine
T("52-9.alt",
  `150–200 m s.l.m.`,
  `150–200 m above sea level`,
  `150–200 m ü. d. M.`);
// Esposizione
T("52-9.esp",
  `Est`,
  `East`,
  `Osten`);
// Terreno
T("52-9.terr",
  `Calcareo e argilloso`,
  `Limestone and clay`,
  `Kalk und Ton`);
// Allevamento
T("52-9.alle",
  `Cordone speronato (metodo Simonit), potatura corta a due gemme`,
  `Spurred cordon (Simonit method), short two-bud pruning`,
  `Kordonerziehung mit Zapfenschnitt (Methode Simonit), kurzer Schnitt auf zwei Augen`);
// Agricoltura
T("52-9.agri",
  `Biologica, concimazione con sovescio`,
  `Organic, fertilised with green manure`,
  `Biologisch, Gründüngung`);
// Densità
T("52-9.dens",
  `2.600–2.800 ceppi per ettaro`,
  `2,600–2,800 vines per hectare`,
  `2.600–2.800 Rebstöcke pro Hektar`);
// Produzione
T("52-9.prod",
  `80 quintali per ettaro`,
  `8,000 kg per hectare`,
  `80 Doppelzentner pro Hektar`);
// Vendemmia
T("52-9.vend",
  `Agosto · a mano, selettiva, in cassette sotto i 20 kg`,
  `August · by hand, selective, in crates under 20 kg`,
  `August · von Hand, selektiv, in Kisten unter 20 kg`);
// Vinificazione
T("52-9.vini",
  `Pressatura soffice e fermentazione a temperatura controllata. Metodo Classico SoloUva. Malolattica assente.`,
  `Gentle pressing and temperature-controlled fermentation. Metodo Classico SoloUva. No malolactic fermentation.`,
  `Sanfte Pressung und temperaturkontrollierte Gärung. Metodo Classico SoloUva. Kein biologischer Säureabbau.`);
// Affinamento
T("52-9.aff",
  `12, 24, 36, 48 o 60 mesi sui lieviti`,
  `12, 24, 36, 48 or 60 months on the lees`,
  `12, 24, 36, 48 oder 60 Monate auf der Hefe`);
// Resa in mosto
T("52-9.resa",
  `45–50%`,
  `45–50%`,
  `45–50 %`);
// Alcol
T("52-9.alc",
  `11% vol.`,
  `11% vol.`,
  `11 % vol.`);
// Dosaggio
T("52-9.dos",
  `Pas dosé (brut nature, dosaggio zero)`,
  `Pas dosé (brut nature, zero dosage)`,
  `Pas dosé (Brut Nature, ohne Dosage)`);
// Temperatura
T("52-9.temp",
  `6–8 °C`,
  `6–8 °C`,
  `6–8 °C`);
// Formati
T("52-9.form",
  `0,75 l · 1,5 l (magnum)`,
  `0.75 l · 1.5 l (magnum)`,
  `0,75 l · 1,5 l (Magnum)`);


/* ---------- PAGINA DEL VINO · 150/9 Blanc de Noirs ---------- */

// riga breve sotto la foto, nella lista 'Gli altri vini'
T("150-9-blanc-de-noirs.card",
  `Blanc de noirs`,
  `Blanc de noirs`,
  `Blanc de Noirs`);
// sopra il nome
T("150-9-blanc-de-noirs.parcel",
  `Particella`,
  `Parcel`,
  `Parzelle`);
// tipologia, sotto il nome
T("150-9-blanc-de-noirs.type",
  `Blanc de noirs · Pas dosé millesimato`,
  `Blanc de noirs · Pas dosé vintage`,
  `Blanc de Noirs · Pas dosé, Jahrgang`);
// testo di presentazione
T("150-9-blanc-de-noirs.intro",
  `Un blanc de noirs di Grasparossa. Uve rosse pressate con delicatezza per ottenere un vino bianco, che conserva la struttura del Grasparossa.`,
  `A blanc de noirs of Grasparossa. Red grapes pressed gently to make a white wine that keeps the structure of Grasparossa.`,
  `Ein Blanc de Noirs aus Grasparossa. Rote Trauben, sanft gepresst, um einen Weißwein zu gewinnen, der die Struktur des Grasparossa bewahrt.`);
// profumi e gusto
T("150-9-blanc-de-noirs.notes",
  `Il Grasparossa porta fiori rossi, viola mammola e rosa, e piccoli frutti: lampone, fragoline di bosco, ciliegia, mora. Con gli anni sui lieviti arrivano note di pepe nero e grafite.`,
  `Grasparossa brings red flowers, sweet violet and rose, and small fruits: raspberry, wild strawberry, cherry, blackberry. With years on the lees come hints of black pepper and graphite.`,
  `Grasparossa bringt rote Blüten, Veilchen und Rose sowie kleine Früchte: Himbeere, Walderdbeere, Kirsche, Brombeere. Mit den Jahren auf der Hefe kommen Noten von schwarzem Pfeffer und Graphit hinzu.`);
// Zona
T("150-9-blanc-de-noirs.zona",
  `Emilia, colline di Castelvetro di Modena`,
  `Emilia, hills of Castelvetro di Modena`,
  `Emilia, Hügel von Castelvetro di Modena`);
// Altitudine
T("150-9-blanc-de-noirs.alt",
  `150–200 m s.l.m.`,
  `150–200 m above sea level`,
  `150–200 m ü. d. M.`);
// Esposizione
T("150-9-blanc-de-noirs.esp",
  `Est-sud-est`,
  `East-south-east`,
  `Ost-Südost`);
// Terreno
T("150-9-blanc-de-noirs.terr",
  `Calcareo e argilloso`,
  `Limestone and clay`,
  `Kalk und Ton`);
// Allevamento
T("150-9-blanc-de-noirs.alle",
  `Cordone speronato (metodo Simonit), potatura corta a due gemme`,
  `Spurred cordon (Simonit method), short two-bud pruning`,
  `Kordonerziehung mit Zapfenschnitt (Methode Simonit), kurzer Schnitt auf zwei Augen`);
// Agricoltura
T("150-9-blanc-de-noirs.agri",
  `Biologica, concimazione con sovescio`,
  `Organic, fertilised with green manure`,
  `Biologisch, Gründüngung`);
// Densità
T("150-9-blanc-de-noirs.dens",
  `2.600–2.800 ceppi per ettaro`,
  `2,600–2,800 vines per hectare`,
  `2.600–2.800 Rebstöcke pro Hektar`);
// Produzione
T("150-9-blanc-de-noirs.prod",
  `80 quintali per ettaro`,
  `8,000 kg per hectare`,
  `80 Doppelzentner pro Hektar`);
// Vendemmia
T("150-9-blanc-de-noirs.vend",
  `Settembre · a mano, selettiva, in cassette sotto i 20 kg`,
  `September · by hand, selective, in crates under 20 kg`,
  `September · von Hand, selektiv, in Kisten unter 20 kg`);
// Vinificazione
T("150-9-blanc-de-noirs.vini",
  `Pressatura soffice e fermentazione a temperatura controllata. Metodo Classico SoloUva. Malolattica assente.`,
  `Gentle pressing and temperature-controlled fermentation. Metodo Classico SoloUva. No malolactic fermentation.`,
  `Sanfte Pressung und temperaturkontrollierte Gärung. Metodo Classico SoloUva. Kein biologischer Säureabbau.`);
// Affinamento
T("150-9-blanc-de-noirs.aff",
  `12, 24, 36, 48 o 60 mesi sui lieviti`,
  `12, 24, 36, 48 or 60 months on the lees`,
  `12, 24, 36, 48 oder 60 Monate auf der Hefe`);
// Resa in mosto
T("150-9-blanc-de-noirs.resa",
  `45–50%`,
  `45–50%`,
  `45–50 %`);
// Alcol
T("150-9-blanc-de-noirs.alc",
  `11% vol.`,
  `11% vol.`,
  `11 % vol.`);
// Dosaggio
T("150-9-blanc-de-noirs.dos",
  `Pas dosé (brut nature, dosaggio zero)`,
  `Pas dosé (brut nature, zero dosage)`,
  `Pas dosé (Brut Nature, ohne Dosage)`);
// Temperatura
T("150-9-blanc-de-noirs.temp",
  `6–8 °C`,
  `6–8 °C`,
  `6–8 °C`);
// Formati
T("150-9-blanc-de-noirs.form",
  `0,75 l · 1,5 l (magnum)`,
  `0.75 l · 1.5 l (magnum)`,
  `0,75 l · 1,5 l (Magnum)`);


/* ---------- PAGINA DEL VINO · 150/9 Rosé ---------- */

// riga breve sotto la foto, nella lista 'Gli altri vini'
T("150-9-rose.card",
  `Rosé`,
  `Rosé`,
  `Rosé`);
// sopra il nome
T("150-9-rose.parcel",
  `Particella`,
  `Parcel`,
  `Parzelle`);
// tipologia, sotto il nome
T("150-9-rose.type",
  `Rosé nature · Pas dosé millesimato`,
  `Rosé nature · Pas dosé vintage`,
  `Rosé nature · Pas dosé, Jahrgang`);
// testo di presentazione
T("150-9-rose.intro",
  `La stessa particella e lo stesso Grasparossa del 150/9 Blanc de Noirs, in versione rosé.`,
  `The same parcel and the same Grasparossa as the 150/9 Blanc de Noirs, made as a rosé.`,
  `Dieselbe Parzelle und derselbe Grasparossa wie beim 150/9 Blanc de Noirs, als Rosé ausgebaut.`);
// profumi e gusto
T("150-9-rose.notes",
  `Il Grasparossa porta fiori rossi, viola mammola e rosa, e piccoli frutti: lampone, fragoline di bosco, ciliegia, mora. Con gli anni sui lieviti arrivano note di pepe nero e grafite.`,
  `Grasparossa brings red flowers, sweet violet and rose, and small fruits: raspberry, wild strawberry, cherry, blackberry. With years on the lees come hints of black pepper and graphite.`,
  `Grasparossa bringt rote Blüten, Veilchen und Rose sowie kleine Früchte: Himbeere, Walderdbeere, Kirsche, Brombeere. Mit den Jahren auf der Hefe kommen Noten von schwarzem Pfeffer und Graphit hinzu.`);
// Zona
T("150-9-rose.zona",
  `Emilia, colline di Castelvetro di Modena`,
  `Emilia, hills of Castelvetro di Modena`,
  `Emilia, Hügel von Castelvetro di Modena`);
// Altitudine
T("150-9-rose.alt",
  `150–200 m s.l.m.`,
  `150–200 m above sea level`,
  `150–200 m ü. d. M.`);
// Esposizione
T("150-9-rose.esp",
  `Est-sud-est`,
  `East-south-east`,
  `Ost-Südost`);
// Terreno
T("150-9-rose.terr",
  `Calcareo e argilloso`,
  `Limestone and clay`,
  `Kalk und Ton`);
// Allevamento
T("150-9-rose.alle",
  `Cordone speronato (metodo Simonit), potatura corta a due gemme`,
  `Spurred cordon (Simonit method), short two-bud pruning`,
  `Kordonerziehung mit Zapfenschnitt (Methode Simonit), kurzer Schnitt auf zwei Augen`);
// Agricoltura
T("150-9-rose.agri",
  `Biologica, concimazione con sovescio`,
  `Organic, fertilised with green manure`,
  `Biologisch, Gründüngung`);
// Densità
T("150-9-rose.dens",
  `2.600–2.800 ceppi per ettaro`,
  `2,600–2,800 vines per hectare`,
  `2.600–2.800 Rebstöcke pro Hektar`);
// Produzione
T("150-9-rose.prod",
  `80 quintali per ettaro`,
  `8,000 kg per hectare`,
  `80 Doppelzentner pro Hektar`);
// Vendemmia
T("150-9-rose.vend",
  `Settembre · a mano, selettiva, in cassette sotto i 20 kg`,
  `September · by hand, selective, in crates under 20 kg`,
  `September · von Hand, selektiv, in Kisten unter 20 kg`);
// Vinificazione
T("150-9-rose.vini",
  `Pressatura soffice e fermentazione a temperatura controllata. Metodo Classico SoloUva. Malolattica assente.`,
  `Gentle pressing and temperature-controlled fermentation. Metodo Classico SoloUva. No malolactic fermentation.`,
  `Sanfte Pressung und temperaturkontrollierte Gärung. Metodo Classico SoloUva. Kein biologischer Säureabbau.`);
// Affinamento
T("150-9-rose.aff",
  `12, 24, 36, 48 o 60 mesi sui lieviti`,
  `12, 24, 36, 48 or 60 months on the lees`,
  `12, 24, 36, 48 oder 60 Monate auf der Hefe`);
// Resa in mosto
T("150-9-rose.resa",
  `45–50%`,
  `45–50%`,
  `45–50 %`);
// Alcol
T("150-9-rose.alc",
  `11% vol.`,
  `11% vol.`,
  `11 % vol.`);
// Dosaggio
T("150-9-rose.dos",
  `Pas dosé (brut nature, dosaggio zero)`,
  `Pas dosé (brut nature, zero dosage)`,
  `Pas dosé (Brut Nature, ohne Dosage)`);
// Temperatura
T("150-9-rose.temp",
  `6–8 °C`,
  `6–8 °C`,
  `6–8 °C`);
// Formati
T("150-9-rose.form",
  `0,75 l · 1,5 l (magnum)`,
  `0.75 l · 1.5 l (magnum)`,
  `0,75 l · 1,5 l (Magnum)`);


/* ---------- PAGINA DEL VINO · 711/25 Blanc de Noirs ---------- */

// riga breve sotto la foto, nella lista 'Gli altri vini'
T("711-25.card",
  `Blanc de noirs`,
  `Blanc de noirs`,
  `Blanc de Noirs`);
// sopra il nome
T("711-25.parcel",
  `Particella`,
  `Parcel`,
  `Parzelle`);
// tipologia, sotto il nome
T("711-25.type",
  `Blanc de noirs · Pas dosé millesimato`,
  `Blanc de noirs · Pas dosé vintage`,
  `Blanc de Noirs · Pas dosé, Jahrgang`);
// testo di presentazione
T("711-25.intro",
  `La particella 711/25 è in pianura, a Villanova (MO), su terreni sabbiosi e argillosi a 20–30 metri di altitudine. Da qui il Sorbara diventa un blanc de noirs.`,
  `Parcel 711/25 lies on the plain at Villanova (MO), on sandy clay soils 20–30 metres above sea level. Here Sorbara becomes a blanc de noirs.`,
  `Die Parzelle 711/25 liegt in der Ebene bei Villanova (MO), auf sandigen Tonböden 20–30 Meter über dem Meeresspiegel. Hier wird der Sorbara zum Blanc de Noirs.`);
// Zona
T("711-25.zona",
  `Emilia, Villanova (MO)`,
  `Emilia, Villanova (MO)`,
  `Emilia, Villanova (MO)`);
// Altitudine
T("711-25.alt",
  `20–30 m s.l.m.`,
  `20–30 m above sea level`,
  `20–30 m ü. d. M.`);
// Esposizione
T("711-25.esp",
  `Est`,
  `East`,
  `Osten`);
// Terreno
T("711-25.terr",
  `Sabbioso e argilloso`,
  `Sand and clay`,
  `Sand und Ton`);
// Allevamento
T("711-25.alle",
  `Guyot (metodo Simonit), potatura corta a due gemme`,
  `Guyot (Simonit method), short two-bud pruning`,
  `Guyot (Methode Simonit), kurzer Schnitt auf zwei Augen`);
// Agricoltura
T("711-25.agri",
  `Biologica, concimazione con sovescio`,
  `Organic, fertilised with green manure`,
  `Biologisch, Gründüngung`);
// Densità
T("711-25.dens",
  `2.600–2.800 ceppi per ettaro`,
  `2,600–2,800 vines per hectare`,
  `2.600–2.800 Rebstöcke pro Hektar`);
// Produzione
T("711-25.prod",
  `80 quintali per ettaro`,
  `8,000 kg per hectare`,
  `80 Doppelzentner pro Hektar`);
// Vendemmia
T("711-25.vend",
  `Settembre · a mano, selettiva, in cassette sotto i 20 kg`,
  `September · by hand, selective, in crates under 20 kg`,
  `September · von Hand, selektiv, in Kisten unter 20 kg`);
// Vinificazione
T("711-25.vini",
  `Pressatura soffice e fermentazione a temperatura controllata. Metodo Classico SoloUva. Malolattica assente.`,
  `Gentle pressing and temperature-controlled fermentation. Metodo Classico SoloUva. No malolactic fermentation.`,
  `Sanfte Pressung und temperaturkontrollierte Gärung. Metodo Classico SoloUva. Kein biologischer Säureabbau.`);
// Affinamento
T("711-25.aff",
  `12, 24, 36, 48 o 60 mesi sui lieviti`,
  `12, 24, 36, 48 or 60 months on the lees`,
  `12, 24, 36, 48 oder 60 Monate auf der Hefe`);
// Resa in mosto
T("711-25.resa",
  `45–50%`,
  `45–50%`,
  `45–50 %`);
// Alcol
T("711-25.alc",
  `11% vol.`,
  `11% vol.`,
  `11 % vol.`);
// Dosaggio
T("711-25.dos",
  `Pas dosé (brut nature, dosaggio zero)`,
  `Pas dosé (brut nature, zero dosage)`,
  `Pas dosé (Brut Nature, ohne Dosage)`);
// Temperatura
T("711-25.temp",
  `6–8 °C`,
  `6–8 °C`,
  `6–8 °C`);
// Formati
T("711-25.form",
  `0,75 l · 1,5 l (magnum)`,
  `0.75 l · 1.5 l (magnum)`,
  `0,75 l · 1,5 l (Magnum)`);


/* ---------- PAGINA DEL VINO · 150/9 ◆ 711/25 Rosé ---------- */

// riga breve sotto la foto, nella lista 'Gli altri vini'
T("150-9-711-25.card",
  `Rosé`,
  `Rosé`,
  `Rosé`);
// sopra il nome
T("150-9-711-25.parcel",
  `Due particelle`,
  `Two parcels`,
  `Zwei Parzellen`);
// tipologia, sotto il nome
T("150-9-711-25.type",
  `Rosé nature · Pas dosé millesimato`,
  `Rosé nature · Pas dosé vintage`,
  `Rosé nature · Pas dosé, Jahrgang`);
// testo di presentazione
T("150-9-711-25.intro",
  `L'incontro delle due particelle: il Grasparossa delle colline di Castelvetro (150/9) e il Sorbara della pianura di Villanova (711/25), in parti uguali. Un rosé che tiene insieme collina e pianura.`,
  `Where the two parcels meet: Grasparossa from the Castelvetro hills (150/9) and Sorbara from the Villanova plain (711/25), in equal parts. A rosé that brings hill and plain together.`,
  `Wo sich die beiden Parzellen begegnen: Grasparossa von den Hügeln von Castelvetro (150/9) und Sorbara aus der Ebene von Villanova (711/25), zu gleichen Teilen. Ein Rosé, der Hügel und Ebene vereint.`);
// Zona
T("150-9-711-25.zona",
  `Emilia, Castelvetro di Modena e Villanova (MO)`,
  `Emilia, Castelvetro di Modena and Villanova (MO)`,
  `Emilia, Castelvetro di Modena und Villanova (MO)`);
// Altitudine
T("150-9-711-25.alt",
  `30–200 m s.l.m.`,
  `30–200 m above sea level`,
  `30–200 m ü. d. M.`);
// Esposizione
T("150-9-711-25.esp",
  `Est-ovest, nord-ovest / sud-est`,
  `East-west, north-west / south-east`,
  `Ost-West, Nordwest / Südost`);
// Terreno
T("150-9-711-25.terr",
  `Calcareo e argilloso; limoso e sabbioso`,
  `Limestone and clay; silt and sand`,
  `Kalk und Ton; Schluff und Sand`);
// Allevamento
T("150-9-711-25.alle",
  `Cordone speronato e Guyot (metodo Simonit), potatura corta a due gemme`,
  `Spurred cordon and Guyot (Simonit method), short two-bud pruning`,
  `Kordonerziehung mit Zapfenschnitt und Guyot (Methode Simonit), kurzer Schnitt auf zwei Augen`);
// Agricoltura
T("150-9-711-25.agri",
  `Biologica, concimazione con sovescio`,
  `Organic, fertilised with green manure`,
  `Biologisch, Gründüngung`);
// Densità
T("150-9-711-25.dens",
  `2.600–2.800 ceppi per ettaro`,
  `2,600–2,800 vines per hectare`,
  `2.600–2.800 Rebstöcke pro Hektar`);
// Produzione
T("150-9-711-25.prod",
  `80 quintali per ettaro`,
  `8,000 kg per hectare`,
  `80 Doppelzentner pro Hektar`);
// Vendemmia
T("150-9-711-25.vend",
  `Settembre · a mano, selettiva, in cassette sotto i 20 kg`,
  `September · by hand, selective, in crates under 20 kg`,
  `September · von Hand, selektiv, in Kisten unter 20 kg`);
// Vinificazione
T("150-9-711-25.vini",
  `Pressatura soffice e fermentazione a temperatura controllata. Metodo Classico SoloUva. Malolattica assente.`,
  `Gentle pressing and temperature-controlled fermentation. Metodo Classico SoloUva. No malolactic fermentation.`,
  `Sanfte Pressung und temperaturkontrollierte Gärung. Metodo Classico SoloUva. Kein biologischer Säureabbau.`);
// Affinamento
T("150-9-711-25.aff",
  `12, 24, 36, 48 o 60 mesi sui lieviti`,
  `12, 24, 36, 48 or 60 months on the lees`,
  `12, 24, 36, 48 oder 60 Monate auf der Hefe`);
// Resa in mosto
T("150-9-711-25.resa",
  `45–50%`,
  `45–50%`,
  `45–50 %`);
// Alcol
T("150-9-711-25.alc",
  `11% vol.`,
  `11% vol.`,
  `11 % vol.`);
// Dosaggio
T("150-9-711-25.dos",
  `Pas dosé (brut nature, dosaggio zero)`,
  `Pas dosé (brut nature, zero dosage)`,
  `Pas dosé (Brut Nature, ohne Dosage)`);
// Temperatura
T("150-9-711-25.temp",
  `6–8 °C`,
  `6–8 °C`,
  `6–8 °C`);
// Formati
T("150-9-711-25.form",
  `0,75 l · 1,5 l (magnum)`,
  `0.75 l · 1.5 l (magnum)`,
  `0,75 l · 1,5 l (Magnum)`);


/* ---------- PAGINA DEL VINO · L'Affinato ancestrale ---------- */

// riga breve sotto la foto, nella lista 'Gli altri vini'
T("affinato.card",
  `Ancestrale`,
  `Ancestral`,
  `Ancestrale`);
// sopra il nome
T("affinato.parcel",
  `Metodo FAB · ancestrale`,
  `FAB method · ancestral`,
  `FAB-Methode · ancestrale`);
// tipologia, sotto il nome
T("affinato.type",
  `Fermentato e affinato in bottiglia · Secco`,
  `Fermented and aged in the bottle · Dry`,
  `In der Flasche vergoren und gereift · Trocken`);
// testo di presentazione
T("affinato.intro",
  `Un ancestrale di Grasparossa. Dopo la macerazione sulle bucce lo imbottigliamo a settembre, mentre l'unica fermentazione alcolica è ancora in corso: il vino nasce e si affina nella bottiglia. La bottiglia è lo spazio di creazione del vino. L'unico vino di BiòSS che non è un Metodo Classico. Perché la nonna lo voleva così.`,
  `An ancestral-method wine of Grasparossa. After skin contact we bottle it in September while its one and only alcoholic fermentation is still under way: the wine is born and aged in the bottle. The bottle is where the wine is created. The only BiòSS wine that is not a Metodo Classico. Because nonna wanted it that way.`,
  `Ein Ancestrale aus Grasparossa. Nach der Maischestandzeit füllen wir ihn im September ab, während seine einzige alkoholische Gärung noch im Gange ist: Der Wein entsteht und reift in der Flasche. Die Flasche ist der Ort, an dem der Wein erschaffen wird. Der einzige Wein von BiòSS, der kein Metodo Classico ist. Weil die Nonna es so wollte.`);
// profumi e gusto
T("affinato.notes",
  `Il Grasparossa porta fiori rossi, viola mammola e rosa, e piccoli frutti: lampone, fragoline di bosco, ciliegia, mora. Con gli anni sui lieviti arrivano note di pepe nero e grafite.`,
  `Grasparossa brings red flowers, sweet violet and rose, and small fruits: raspberry, wild strawberry, cherry, blackberry. With years on the lees come hints of black pepper and graphite.`,
  `Grasparossa bringt rote Blüten, Veilchen und Rose sowie kleine Früchte: Himbeere, Walderdbeere, Kirsche, Brombeere. Mit den Jahren auf der Hefe kommen Noten von schwarzem Pfeffer und Graphit hinzu.`);
// Zona
T("affinato.zona",
  `Emilia, colline di Castelvetro di Modena`,
  `Emilia, hills of Castelvetro di Modena`,
  `Emilia, Hügel von Castelvetro di Modena`);
// Altitudine
T("affinato.alt",
  `150–200 m s.l.m.`,
  `150–200 m above sea level`,
  `150–200 m ü. d. M.`);
// Esposizione
T("affinato.esp",
  `Est-sud-est`,
  `East-south-east`,
  `Ost-Südost`);
// Terreno
T("affinato.terr",
  `Argilloso, con marne e carbonati`,
  `Clay, with marl and carbonates`,
  `Ton mit Mergel und Karbonaten`);
// Allevamento
T("affinato.alle",
  `Cordone speronato (metodo Simonit), potatura corta a due gemme`,
  `Spurred cordon (Simonit method), short two-bud pruning`,
  `Kordonerziehung mit Zapfenschnitt (Methode Simonit), kurzer Schnitt auf zwei Augen`);
// Agricoltura
T("affinato.agri",
  `Biologica, concimazione con sovescio`,
  `Organic, fertilised with green manure`,
  `Biologisch, Gründüngung`);
// Densità
T("affinato.dens",
  `2.600–2.800 ceppi per ettaro`,
  `2,600–2,800 vines per hectare`,
  `2.600–2.800 Rebstöcke pro Hektar`);
// Produzione
T("affinato.prod",
  `80 quintali per ettaro`,
  `8,000 kg per hectare`,
  `80 Doppelzentner pro Hektar`);
// Vendemmia
T("affinato.vend",
  `Settembre · a mano, selettiva, in cassette sotto i 20 kg`,
  `September · by hand, selective, in crates under 20 kg`,
  `September · von Hand, selektiv, in Kisten unter 20 kg`);
// Vinificazione
T("affinato.vini",
  `Macerazione sulle bucce. Metodo FAB (Fermentato e Affinato in Bottiglia), ancestrale: imbottigliato a settembre durante l'unica fermentazione alcolica.`,
  `Skin contact. FAB method (Fermented and Aged in the Bottle), ancestral: bottled in September during its only alcoholic fermentation.`,
  `Maischestandzeit. FAB-Methode (Fermentato e Affinato in Bottiglia – in der Flasche vergoren und gereift), ancestrale: im September während der einzigen alkoholischen Gärung abgefüllt.`);
// Resa in mosto
T("affinato.resa",
  `45–50%`,
  `45–50%`,
  `45–50 %`);
// Alcol
T("affinato.alc",
  `12% vol.`,
  `12% vol.`,
  `12 % vol.`);
// Temperatura
T("affinato.temp",
  `10–12 °C`,
  `10–12 °C`,
  `10–12 °C`);
// Formati
T("affinato.form",
  `0,75 l · 1,5 l (magnum)`,
  `0.75 l · 1.5 l (magnum)`,
  `0,75 l · 1,5 l (Magnum)`);

/* ---------- PAGINA PRIVACY (privacy.html) ---------- */
T("ft.privacy",
  `Privacy`,
  `Privacy`,
  `Datenschutz`);
T("pr.back",
  `← Torna al sito`,
  `← Back to the site`,
  `← Zurück zur Website`);
T("pr.intro",
  `Informativa sul trattamento dei dati personali ai sensi degli articoli 13 e 14 del Regolamento (UE) 2016/679 (GDPR).`,
  `Information on the processing of personal data under Articles 13 and 14 of Regulation (EU) 2016/679 (GDPR).`,
  `Informationen zur Verarbeitung personenbezogener Daten gemäß Art. 13 und 14 der Verordnung (EU) 2016/679 (DSGVO).`);
T("pr.1",
  `<h2>Titolare del trattamento</h2><p>Azienda agricola semplice Filippo Gianaroli, Via Rolda 89/b, 41014 Castelvetro di Modena (MO), Italia. P. IVA 02979890361. Email: <a href="mailto:info@biosswine.com">info@biosswine.com</a>.</p>`,
  `<h2>Data controller</h2><p>Azienda agricola semplice Filippo Gianaroli, Via Rolda 89/b, 41014 Castelvetro di Modena (MO), Italy. VAT no. IT02979890361. Email: <a href="mailto:info@biosswine.com">info@biosswine.com</a>.</p>`,
  `<h2>Verantwortlicher</h2><p>Azienda agricola semplice Filippo Gianaroli, Via Rolda 89/b, 41014 Castelvetro di Modena (MO), Italien. USt-IdNr. IT02979890361. E-Mail: <a href="mailto:info@biosswine.com">info@biosswine.com</a>.</p>`);
T("pr.2",
  `<h2>Navigazione sul sito e cookie</h2><p>Il sito non utilizza cookie, né strumenti di statistica, profilazione o pubblicità. I caratteri tipografici e le immagini sono ospitati sul nostro server, con un'unica eccezione: le ultime foto del nostro profilo Instagram nella pagina principale (vedi sotto).</p><p>Il fornitore del servizio di hosting, Aruba S.p.A. (Italia), registra automaticamente alcuni dati tecnici necessari al funzionamento e alla sicurezza del sito, come l'indirizzo IP e l'orario della visita, che vengono conservati per il tempo strettamente necessario.</p><p>La lingua che scegliete viene ricordata solo nel vostro browser (memoria locale) e non ci viene inviata.</p><h2>Foto da Instagram</h2><p>Per mostrare nella pagina principale le ultime foto di @bioss.wine usiamo il servizio Behold (behold.so). Quando aprite la pagina principale, il vostro browser scarica l'elenco delle foto e le immagini direttamente dai server di Behold, che ricevono così il vostro indirizzo IP e alcuni dati tecnici del browser. Behold tratta questi dati secondo la propria informativa sulla privacy. La base giuridica è il nostro legittimo interesse a mostrare la nostra attività su Instagram (art. 6, par. 1, lett. f del GDPR).</p>`,
  `<h2>Browsing the website and cookies</h2><p>The website does not use cookies or any analytics, profiling or advertising tools. Fonts and images are hosted on our own server, with one exception: the latest photos from our Instagram profile on the home page (see below).</p><p>The hosting provider, Aruba S.p.A. (Italy), automatically records some technical data needed to run and secure the website, such as the IP address and the time of the visit, which are kept only for as long as strictly necessary.</p><p>The language you choose is remembered only in your browser (local storage) and is not sent to us.</p><h2>Photos from Instagram</h2><p>To show the latest photos from @bioss.wine on the home page we use the Behold service (behold.so). When you open the home page, your browser downloads the list of photos and the images directly from Behold’s servers, which therefore receive your IP address and some technical data about your browser. Behold processes this data according to its own privacy policy. The legal basis is our legitimate interest in showing our activity on Instagram (Art. 6(1)(f) GDPR).</p>`,
  `<h2>Nutzung der Website und Cookies</h2><p>Die Website verwendet keine Cookies und keine Analyse-, Profiling- oder Werbewerkzeuge. Schriften und Bilder liegen auf unserem eigenen Server, mit einer Ausnahme: die neuesten Fotos unseres Instagram-Profils auf der Startseite (siehe unten).</p><p>Der Hosting-Anbieter, Aruba S.p.A. (Italien), speichert automatisch einige technische Daten, die für den Betrieb und die Sicherheit der Website nötig sind, etwa die IP-Adresse und den Zeitpunkt des Besuchs. Sie werden nur so lange wie unbedingt nötig aufbewahrt.</p><p>Die gewählte Sprache wird nur in Ihrem Browser (lokaler Speicher) gespeichert und nicht an uns übermittelt.</p><h2>Fotos von Instagram</h2><p>Um auf der Startseite die neuesten Fotos von @bioss.wine zu zeigen, nutzen wir den Dienst Behold (behold.so). Wenn Sie die Startseite öffnen, lädt Ihr Browser die Fotoliste und die Bilder direkt von den Servern von Behold. Behold erhält dabei Ihre IP-Adresse und einige technische Daten Ihres Browsers und verarbeitet sie gemäß seiner eigenen Datenschutzerklärung. Rechtsgrundlage ist unser berechtigtes Interesse, unsere Aktivitäten auf Instagram zu zeigen (Art. 6 Abs. 1 lit. f DSGVO).</p>`);
T("pr.3",
  `<h2>Richieste di contatto</h2><p>Se ci scrivete via email, ci chiamate o ci contattate su Instagram, usiamo i dati che ci fornite (nome, recapiti, contenuto del messaggio) solo per rispondervi e organizzare la visita. La base giuridica è l'esecuzione di misure richieste da voi prima di un'eventuale prenotazione (art. 6, par. 1, lett. b GDPR). Conserviamo questi dati per il tempo necessario a gestire la richiesta.</p>`,
  `<h2>Contact requests</h2><p>If you email us, call us or contact us on Instagram, we use the data you provide (name, contact details, content of the message) only to reply to you and to arrange your visit. The legal basis is taking steps at your request prior to a possible booking (Art. 6(1)(b) GDPR). We keep this data for as long as needed to handle your request.</p>`,
  `<h2>Kontaktanfragen</h2><p>Wenn Sie uns eine E-Mail schreiben, anrufen oder über Instagram kontaktieren, verwenden wir die von Ihnen angegebenen Daten (Name, Kontaktdaten, Inhalt der Nachricht) nur, um Ihnen zu antworten und Ihren Besuch zu organisieren. Rechtsgrundlage ist die Durchführung vorvertraglicher Maßnahmen auf Ihre Anfrage (Art. 6 Abs. 1 lit. b DSGVO). Wir bewahren diese Daten so lange auf, wie es für die Bearbeitung Ihrer Anfrage nötig ist.</p>`);
T("pr.4",
  `<h2>Prenotazioni e pagamenti</h2><p>Le prenotazioni e i pagamenti delle degustazioni avvengono sulla piattaforma SumUp Bookings, gestita da SumUp, che tratta i dati secondo la propria informativa sulla privacy. Noi riceviamo i dati necessari a gestire la prenotazione (nome, recapiti, data e numero di persone) e li usiamo solo per organizzare la visita e per gli obblighi fiscali e contabili previsti dalla legge (art. 6, par. 1, lett. b e c GDPR).</p>`,
  `<h2>Bookings and payments</h2><p>Tasting bookings and payments take place on the SumUp Bookings platform, run by SumUp, which processes data according to its own privacy policy. We receive the data needed to manage the booking (name, contact details, date and number of people) and use it only to organise the visit and for the tax and accounting obligations required by law (Art. 6(1)(b) and (c) GDPR).</p>`,
  `<h2>Buchungen und Zahlungen</h2><p>Buchungen und Zahlungen für Verkostungen erfolgen über die Plattform SumUp Bookings, betrieben von SumUp, die die Daten gemäß ihrer eigenen Datenschutzerklärung verarbeitet. Wir erhalten die zur Verwaltung der Buchung nötigen Daten (Name, Kontaktdaten, Datum und Personenzahl) und verwenden sie nur zur Organisation des Besuchs und für gesetzliche Steuer- und Buchhaltungspflichten (Art. 6 Abs. 1 lit. b und c DSGVO).</p>`);
T("pr.5",
  `<h2>Link esterni e destinatari</h2><p>Il sito contiene link a Instagram, Facebook, Google Maps, SumUp e al sito della FIVI: seguendo un link si passa a servizi di terzi, con le loro regole sulla privacy.</p><p>Non vendiamo né cediamo i vostri dati. Possono accedervi solo i fornitori tecnici citati (Aruba per l'hosting, Behold per le foto di Instagram e SumUp per le prenotazioni) e, se necessario, il nostro consulente per gli adempimenti fiscali.</p>`,
  `<h2>External links and recipients</h2><p>The website contains links to Instagram, Facebook, Google Maps, SumUp and the FIVI website: following a link takes you to third-party services with their own privacy rules.</p><p>We do not sell or share your data. It can only be accessed by the technical providers mentioned (Aruba for hosting, Behold for the Instagram photos and SumUp for bookings) and, where necessary, by our accountant for tax purposes.</p>`,
  `<h2>Externe Links und Empfänger</h2><p>Die Website enthält Links zu Instagram, Facebook, Google Maps, SumUp und zur Website der FIVI: Wenn Sie einem Link folgen, gelangen Sie zu Diensten Dritter mit eigenen Datenschutzregeln.</p><p>Wir verkaufen Ihre Daten nicht und geben sie nicht weiter. Zugriff haben nur die genannten technischen Dienstleister (Aruba für das Hosting, Behold für die Instagram-Fotos und SumUp für die Buchungen) und, falls nötig, unser Steuerberater.</p>`);
T("pr.6",
  `<h2>I vostri diritti</h2><p>Potete chiedere in ogni momento l'accesso ai vostri dati, la rettifica, la cancellazione, la limitazione del trattamento e la portabilità, e potete opporvi al trattamento, scrivendo a <a href="mailto:info@biosswine.com">info@biosswine.com</a>.</p><p>Avete inoltre il diritto di presentare reclamo al Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener">garanteprivacy.it</a>).</p>`,
  `<h2>Your rights</h2><p>You can ask at any time for access to your data, rectification, erasure, restriction of processing and data portability, and you can object to processing, by writing to <a href="mailto:info@biosswine.com">info@biosswine.com</a>.</p><p>You also have the right to lodge a complaint with the Italian data protection authority, the Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener">garanteprivacy.it</a>), or with the authority in your country.</p>`,
  `<h2>Ihre Rechte</h2><p>Sie können jederzeit Auskunft über Ihre Daten, deren Berichtigung, Löschung, Einschränkung der Verarbeitung und Übertragbarkeit verlangen sowie der Verarbeitung widersprechen, indem Sie an <a href="mailto:info@biosswine.com">info@biosswine.com</a> schreiben.</p><p>Außerdem haben Sie das Recht, sich bei der italienischen Datenschutzbehörde, dem Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener">garanteprivacy.it</a>), oder bei der Aufsichtsbehörde Ihres Landes zu beschweren.</p>`);
T("pr.agg",
  `Ultimo aggiornamento: dicembre 2026.`,
  `Last updated: December 2026.`,
  `Letzte Aktualisierung: Dezember 2026.`);

/* ---------- PROVA: descrizioni delle bottiglie nella home (solo italiano) ---------- */
T("wi.d1",
  `Il Trebbiano Modenese dà l'acidità. Il Trebbiano di Spagna ci mette la ciccia. Metodo Classico. Fresco, agrumato e spaziale sui lunghi affinamenti.<br>Suona come Helter Skelter - The Beatles`,
  `Trebbiano Modenese brings the acidity. Trebbiano di Spagna adds the flesh. Metodo Classico. Fresh, citrusy and out of this world after long ageing.<br>Sounds like Helter Skelter - The Beatles`,
  `Der Trebbiano Modenese bringt die Säure. Der Trebbiano di Spagna bringt Fleisch auf die Rippen. Metodo Classico. Frisch, zitrusfruchtig – und nach langer Reife einfach galaktisch.<br>Klingt wie Helter Skelter - The Beatles`);
T("wi.d2",
  `Grasparossa. Metodo Classico. Ma blanc de noirs. Se non te lo dicono sembra di bere champagne.<br>Suona come Walk on the Wild Side - Lou Reed`,
  `Grasparossa. Metodo Classico. But blanc de noirs. If nobody tells you, you would think you were drinking Champagne.<br>Sounds like Walk on the Wild Side - Lou Reed`,
  `Grasparossa. Metodo Classico. Aber Blanc de Noirs. Wenn es dir niemand sagt, glaubst du, Champagner zu trinken.<br>Klingt wie Walk on the Wild Side - Lou Reed`);
T("wi.d3",
  `Grasparossa. Metodo Classico. Rosé nature. Perfetto per ogni situazione, dal pranzo alla cena all'aperitivo.<br>Suona come Foxy Lady - Jimi Hendrix`,
  `Grasparossa. Metodo Classico. Rosé nature. Perfect for any occasion, from lunch to dinner to aperitivo.<br>Sounds like Foxy Lady - Jimi Hendrix`,
  `Grasparossa. Metodo Classico. Rosé nature. Perfekt für jede Gelegenheit, vom Mittagessen über das Abendessen bis zum Aperitif.<br>Klingt wie Foxy Lady - Jimi Hendrix`);
T("wi.d4",
  `Sorbara. Metodo Classico. Fresco ma morbido. Strano perché fatto in collina.<br>Suona come Ziggy Stardust - David Bowie`,
  `Sorbara. Metodo Classico. Fresh yet soft. Unusual, because it is made in the hills.<br>Sounds like Ziggy Stardust - David Bowie`,
  `Sorbara. Metodo Classico. Frisch, aber weich. Ungewöhnlich, weil er in den Hügeln entsteht.<br>Klingt wie Ziggy Stardust - David Bowie`);
T("wi.d5",
  `Grasparossa e Sorbara maritati, non assemblati. Metodo Classico. Detto anche Satana in Chiesa. Non si poteva fare ma l'abbiamo fatto.<br>Suona come Anti-Pope - The Damned`,
  `Grasparossa and Sorbara married, not blended. Metodo Classico. Also known as Satan in Church. It couldn't be done, but we did it.<br>Sounds like Anti-Pope - The Damned`,
  `Grasparossa und Sorbara – vermählt, nicht verschnitten. Metodo Classico. Auch „Satan in der Kirche“ genannt. Eigentlich undenkbar – wir haben es trotzdem getan.<br>Klingt wie Anti-Pope - The Damned`);

/* ---------- PROVA: nuovo footer ---------- */
T("ftn.eno", `Enoturismo`, `Wine tourism`, `Weintourismus`);
T("ftn.cantiniere", `Cantiniere a domicilio`, `Rent-a-Winemaker`, `Rent-a-Winzer`);
T("ftn.contatti", `Contatti`, `Contact`, `Kontakt`);
T("ftn.prenota", `Prenota`, `Book`, `Buchen`);
T("ftn.scopri", `Scopri`, `Discover`, `Entdecken`);
T("ftn.aiuto", `Se hai bisogno di aiuto o informazioni`, `If you need help or information`, `Wenn du Hilfe oder Informationen brauchst`);
T("ftn.faq", `FAQ`, `FAQ`, `FAQ`);
T("ftn.termini", `Termini e condizioni`, `Terms and conditions`, `Allgemeine Geschäftsbedingungen`);
T("ftn.privacy", `Privacy Policy`, `Privacy Policy`, `Datenschutz`);
T("ftn.cookie", `Cookie Policy`, `Cookie Policy`, `Cookie-Richtlinie`);
T("ftn.legale",
  `BiòSS<br>Az. Ag. Filippo Gianaroli<br>P.IVA 02979890361<br>MO 348375<br>Via Rolda 89/b, 41014 Castelvetro di Modena (MO), Italia<br><a href="mailto:info@biosswine.com">info@biosswine.com</a><br><a href="tel:+393357374872">+39 335 737 4872</a> (Filippo)`,
  `BiòSS<br>Az. Ag. Filippo Gianaroli<br>VAT no. IT02979890361<br>MO 348375<br>Via Rolda 89/b, 41014 Castelvetro di Modena (MO), Italy<br><a href="mailto:info@biosswine.com">info@biosswine.com</a><br><a href="tel:+393357374872">+39 335 737 4872</a> (Filippo)`,
  `BiòSS<br>Az. Ag. Filippo Gianaroli<br>USt-IdNr. IT02979890361<br>MO 348375<br>Via Rolda 89/b, 41014 Castelvetro di Modena (MO), Italien<br><a href="mailto:info@biosswine.com">info@biosswine.com</a><br><a href="tel:+393357374872">+39 335 737 4872</a> (Filippo)`);
T("ftn.preferenze", `Preferenze Cookie`, `Cookie preferences`, `Cookie-Einstellungen`);

/* ---------- PROVA: didascalie dell'apertura "racconto" ---------- */
T("rac.1", `Il tempo crea`, `Time creates`, `Die Zeit erschafft`);
T("rac.2", `Il tempo affina`, `Time refines`, `Die Zeit verfeinert`);
T("rac.3", `Il tempo cambia`, `Time changes`, `Die Zeit verändert`);
T("rac.4", `Il tempo e lo spazio`, `Time and space`, `Zeit und Raum`);
T("rac.4s", `formano lo spaziotempo`, `form spacetime`, `bilden die Raumzeit`);
T("rac.5", `La gravità`, `Gravity`, `Die Schwerkraft`);
T("rac.5s", `altera lo spaziotempo`, `bends spacetime`, `krümmt die Raumzeit`);
T("rac.6", `Lo spaziotempo e la gravità fanno`, `Spacetime and gravity make`, `Raumzeit und Schwerkraft machen`);

/* ---------- PROVA: pagina Contatti (contatti.html) ---------- */
T("ct.back", `← Torna al sito`, `← Back to the website`, `← Zurück zur Website`);
T("ct.it", `Per richieste in italiano`, `For requests in Italian`, `Für Anfragen auf Italienisch`);
T("ct.en", `Per richieste in inglese`, `For requests in English`, `Für Anfragen auf Englisch`);
T("ct.de", `Per richieste in tedesco`, `For requests in German`, `Für Anfragen auf Deutsch`);
T("ct.tel", `Telefono`, `Phone`, `Telefon`);
T("ct.mail", `Email`, `Email`, `E-Mail`);
T("ct.gen", `Email generale`, `General email`, `Allgemeine E-Mail`);
T("ct.addr", `Indirizzo`, `Address`, `Adresse`);
T("ct.orari", `Orari di apertura`, `Opening hours`, `Öffnungszeiten`);
T("ct.orari.v", `Lun–Dom 09–18`, `Mon–Sun 9am–6pm`, `Mo–So 9–18 Uhr`);

/* ---------- PROVA: testi dal documento "00 TESTI SITO INTERNET" (dicembre 2026) ---------- */
T("nav.contatti",
  `Contatti`,
  `Contact`,
  `Kontakt`);

T("nav.eno",
  `Enoturismo`,
  `Wine tourism`,
  `Weintourismus`);

T("nav.identita",
  `Identità`,
  `Identity`,
  `Identität`);

T("nav.storia",
  `Storia`,
  `Our story`,
  `Geschichte`);

T("nav.oggi",
  `Oggi`,
  `Today`,
  `Heute`);

T("chi.h",
  `Chi siamo`,
  `About us`,
  `Über uns`);

T("chi.p1",
  `Siamo una famiglia di vignaioli sulle colline di Castelvetro di Modena.<br>Facciamo una cosa sola: Metodo Classico, solo da uve autoctone.<br>Ogni fase della creazione, dalla potatura al dégorgement, passa dalle nostre mani, bottiglia per bottiglia.`,
  `We are a family of winegrowers on the hills of Castelvetro di Modena.<br>We do one thing only: Metodo Classico, from native grapes alone.<br>Every stage of the making, from pruning to disgorging, passes through our hands, bottle by bottle.`,
  `Wir sind eine Winzerfamilie in den Hügeln von Castelvetro di Modena.<br>Wir machen nur eines: Metodo Classico, ausschließlich aus autochthonen Rebsorten.<br>Jeder Schritt, vom Rebschnitt bis zum Degorgieren, bleibt in unseren Händen – Flasche für Flasche.`);

T("chi.p2",
  `Lavoriamo per chi cerca ricchezza d’animo e cultura, e sa che questa ricerca passa anche attraverso un calice. Per gli edonisti consapevoli, i gastronomi che amano innovare e gli operatori che scelgono vini con una voce propria.`,
  `We work for people who seek richness of spirit and culture, and know that this search also passes through a glass of wine. For mindful hedonists, food lovers who like to innovate, and trade professionals who choose wines with a voice of their own.`,
  `Wir machen Wein für Menschen, die Tiefe und Kultur suchen – und wissen, dass man sie auch im Glas finden kann. Für bewusste Genießer, für neugierige Feinschmecker und für Profis aus Handel und Gastronomie, die Weine mit Charakter und eigener Handschrift schätzen.`);

T("id.h",
  `Identità`,
  `Identity`,
  `Identität`);

T("id.1p",
  `Più che produrre, creiamo vini. Il nostro lavoro è al contempo meditazione, spazio d’arte e riflessione: è la nostra vita, il nostro ikigai.`,
  `Rather than producing wine, we create it. Our work is meditation, art and reflection at once: it is our life, our ikigai.`,
  `Wir produzieren keine Weine, wir kreieren sie. Unsere Arbeit ist Meditation, Kunst und Besinnung zugleich: Sie ist unser Leben, unser Ikigai.`);

T("id.4h",
  `SoloUva`,
  `SoloUva`,
  `SoloUva`);

T("id.4p",
  `Per la presa di spuma non usiamo zucchero di canna o di barbabietola: usiamo solo i mosti delle nostre uve. È così che creiamo le nostre cuvée: unendo in bottiglia vini base e mosti di vitigni diversi diamo vita ad assemblaggi vivi.`,
  `For the second fermentation we use no cane or beet sugar, only the must of our own grapes. This is how we create our cuvées: by bringing together base wines and musts of different varieties in the bottle, we give life to living blends.`,
  `Für die zweite Gärung verwenden wir weder Rohr- noch Rübenzucker, sondern ausschließlich den Most unserer eigenen Trauben. Wir vereinen in der Flasche Grundweine und Moste verschiedener Rebsorten und schaffen so lebendige Cuvées.`);

T("id.5p",
  `Gestiamo circa 6,5 ettari di vigneti a conduzione biologica. Per noi la difesa del vigneto inizia dall’osservazione: monitorare le piante, seguirne lo sviluppo nel corso delle stagioni e intervenire al momento giusto. È un lavoro quotidiano, fatto di prevenzione, attenzione ai dettagli e presenza in campo.`,
  `We farm about 6.5 hectares of vineyards organically. For us, protecting the vineyard starts with observation: watching the vines, following their growth through the seasons and stepping in at the right moment. It is daily work, built on prevention, attention to detail and time spent in the vineyard.`,
  `Wir bewirtschaften rund 6,5 Hektar Weinberge biologisch. Für uns beginnt der Schutz des Weinbergs mit genauem Hinsehen: die Reben im Blick behalten, ihre Entwicklung im Lauf der Jahreszeiten verfolgen und im richtigen Moment eingreifen. Das ist tägliche Arbeit, getragen von Vorbeugung, einem Blick fürs Detail und viel Zeit draußen im Weinberg.`);

T("id.6p",
  `Dalla vigna al calice, ci siamo solo noi. Curiamo e viviamo l'intera creazione internamente, senza delegare.`,
  `From the vineyard to the glass, it's just us. We tend and live every step of the creation ourselves, and never hand it over to anyone else.`,
  `Vom Weinberg bis ins Glas sind nur wir am Werk. Jeden Schritt der Entstehung begleiten und leben wir selbst – nichts geben wir aus der Hand.`);

T("sc.1h",
  `Solo millesimati`,
  `Vintage only`,
  `Nur Jahrgangsweine`);

T("sc.2h",
  `Solo pas dosé`,
  `Pas dosé only`,
  `Nur Pas dosé`);

T("wi.h",
  `I vini`,
  `The wines`,
  `Die Weine`);

T("wi.p",
  `I nostri Metodi Classici da uve autoctone hanno un carattere più gastronomico di quelli da Chardonnay e Pinot Nero: dove questi cercano morbidezza, cremosità e note di pasticceria, BiòSS porta una prevalenza di frutti e fiori, esprimendo un profilo più territoriale. L'acidità di Grasparossa, Sorbara e Trebbiani è più sfaccettata, la mineralità dei suoli calcarei e argillosi di Castelvetro più decisa, e i tannini del Grasparossa danno la struttura per accompagnare salumi, carni e piatti ricchi.`,
  `Our Metodo Classico wines from native grapes are more food-friendly than those made from Chardonnay and Pinot Noir. Where those lean towards softness, creaminess and pastry notes, BiòSS is mostly about fruit and flowers, with a profile shaped by its land. The acidity of Grasparossa, Sorbara and our two Trebbiano varieties is more layered, the minerality of Castelvetro’s limestone and clay soils more pronounced, and Grasparossa’s tannins give the wines the structure to stand up to charcuterie, meat and rich dishes.`,
  `Unsere Metodo-Classico-Weine aus autochthonen Trauben passen besser zum Essen als jene aus Chardonnay und Pinot Noir. Wo diese auf Weichheit, Cremigkeit und Gebäcknoten setzen, bringt BiòSS vor allem Frucht und Blüten ins Glas – mit einem Profil, das von seinem Terroir geprägt ist. Die Säure von Grasparossa, Sorbara und unseren beiden Trebbiano-Sorten ist vielschichtiger, die Mineralität der Kalk- und Tonböden von Castelvetro ausgeprägter, und die Tannine des Grasparossa geben den Weinen die Struktur, um bei Prosciutto, Fleisch und kräftigen Gerichten zu bestehen.`);

T("mu.h",
  `Mulsum`,
  `Mulsum`,
  `Mulsum`);

T("mu.p1",
  `Che cos'è? Difficile a dirsi, siamo gli unici produttori in Italia a crearlo e forse al mondo. Da un vino base di Trebbiano Modenese, usiamo il miele delle nostre api come fonte di zuccheri per la presa di spuma. Noi lo chiamiamo Mulsum Metodo Classico.`,
  `What is it, you ask? Hard to say: we are the only producers in Italy who make it, and perhaps the only ones in the world. Starting from a Trebbiano Modenese base wine, we use honey from our own bees as the source of sugar for the second fermentation. We call it Mulsum Metodo Classico.`,
  `Was das ist? Schwer zu sagen: Wir sind die einzigen Erzeuger in Italien, die ihn herstellen, vielleicht sogar die einzigen weltweit. Ausgangspunkt ist ein Grundwein aus Trebbiano Modenese; für die zweite Gärung verwenden wir als Zuckerquelle den Honig unserer eigenen Bienen. Wir nennen ihn Mulsum Metodo Classico.`);

T("mu.p2",
  `Abbiamo ripreso questo termine dall'antica Roma. Allora, era realizzato aggiungendo miele e spezie al vino, ed era spesso servito all'inizio dei banchetti, durante il rituale del gustus, introducendo gli ospiti alla cena con un gesto di ospitalità e condivisione.`,
  `We took the name from ancient Rome. Back then it was made by adding honey and spices to wine, and was often served at the start of banquets, during the ritual of the gustus, welcoming guests to dinner with a gesture of hospitality and sharing.`,
  `Den Namen haben wir aus dem alten Rom übernommen. Dort mischte man Wein mit Honig und Gewürzen und servierte ihn oft zu Beginn eines Festmahls, beim Ritual des Gustus: eine Geste der Gastfreundschaft und des Teilens, mit der man die Gäste zu Tisch empfing.`);

T("mu.f1",
  `Abbiamo 10 alveari, che corrispondono a circa 500.000 api.`,
  `We have 10 hives, about 500,000 bees.`,
  `Wir haben 10 Bienenstöcke, das sind rund 500.000 Bienen.`);

T("mu.f2",
  `In una bottiglia di Mulsum ci sono circa 11.000 bollicine.`,
  `A bottle of Mulsum holds about 11,000 bubbles.`,
  `In einer Flasche Mulsum stecken rund 11.000 Bläschen.`);

T("mu.f3",
  `Creiamo circa 400 bottiglie all'anno di Mulsum, equivalenti a 4.400.000 bollicine.`,
  `We make about 400 bottles of Mulsum a year, which comes to 4,400,000 bubbles.`,
  `Wir erzeugen rund 400 Flaschen Mulsum im Jahr, das sind 4.400.000 Bläschen.`);

T("mu.f4",
  `Quindi ogni BiòSS-ape contribuisce alla realizzazione di almeno 9 bollicine.`,
  `So every BiòSS bee helps make at least 9 bubbles.`,
  `Jede BiòSS-Biene trägt also zu mindestens 9 Bläschen bei.`);

T("mu.p3",
  `Per noi rappresenta la massima espressione di biodiversità e terroir. Durante la fioritura, le nostre api bottinano il nettare e il polline delle essenze da sovescio e della flora spontanea che cresce tra i filari. Ogni specie botanica trasferisce al nettare i propri composti aromatici e le proprie sfumature olfattive, dando vita a un miele millefiori che è la fotografia botanica delle nostre colline in quella precisa annata.`,
  `For us it is the highest expression of biodiversity and terroir. During flowering, our bees gather nectar and pollen from the cover crops and the wild flowers growing in between the rows. Each botanical species passes its own aromatic compounds and scents on to the nectar, creating a wildflower honey that is a botanical snapshot of our hills in that exact vintage.`,
  `Für uns ist er der reinste Ausdruck von Biodiversität und Terroir. Während der Blüte sammeln unsere Bienen Nektar und Pollen aus der Begrünung und von den Wildblumen zwischen den Rebzeilen. Jede Pflanze gibt dem Nektar ihre eigenen Aromen und Duftnuancen mit – so entsteht ein Blütenhonig: ein botanisches Porträt unserer Hügel in genau diesem Jahrgang.`);

T("mu.p4",
  `Durante la presa di spuma, i lieviti trasformano questi zuccheri integrando nel Trebbiano Modenese tutto il patrimonio floreale del vigneto. Il risultato è un doppio legame con il territorio: alle radici di un vitigno autoctono si unisce l'impronta viva dell'intero ecosistema che lo circonda.`,
  `During the second fermentation, the yeasts transform these sugars, bringing the whole floral heritage of the vineyard into the Trebbiano Modenese. The result is a double bond with the land: the roots of a native variety are joined by the living imprint of the entire ecosystem around it.`,
  `Während der zweiten Gärung verwandeln die Hefen diese Zucker und bringen das ganze florale Erbe des Weinbergs in den Trebbiano Modenese. So entsteht eine doppelte Bindung an das Land: Zu den Wurzeln einer autochthonen Rebsorte kommt der lebendige Abdruck des gesamten Ökosystems, das sie umgibt.`);

T("st.h",
  `Storia`,
  `Our story`,
  `Geschichte`);

T("st.p",
  `Ce la stiamo facendo. Siamo una realtà giovane e veniamo da tutt'altre vite.`,
  `We’re still writing it. We are a young winery and we come from completely different lives.`,
  `Wir schreiben sie gerade erst. Wir sind ein junges Weingut, und jeder von uns kommt aus einem ganz anderen Leben.`);

T("st.1h",
  `2015 — Il cambio di vita`,
  `2015 — A change of life`,
  `2015 — Ein neues Leben`);

T("st.1p",
  `Dopo anni passati come commerciale in svariati settori, Filippo — titolare della cantina — decide di lasciarsi alle spalle la frenesia delle vendite per diventare viticoltore. È da questa svolta che nasce il progetto. Insieme al figlio Aidan, allora adolescente, pianta le nuove vigne. Mentre aspetta i tre anni necessari a far entrare le piante in produzione, inizia a vinificare le uve di suo padre Donato, scoprendo la spumantizzazione e il Metodo Classico.`,
  `After years working in sales across many industries, Filippo — the owner of the winery — decides to leave the frenzy of selling behind and become a grape grower. The project is born from this turning point. Together with his son Aidan, then a teenager, he plants the new vineyards. While waiting the three years it takes for the vines to bear fruit, he starts making wine from the grapes of his father Donato, discovering the world of sparkling wines and the Metodo Classico.`,
  `Nach Jahren im Vertrieb verschiedenster Branchen beschließt Filippo – Inhaber des Weinguts –, die Hektik des Verkaufs hinter sich zu lassen und Winzer zu werden. Aus dieser Wende entsteht das Projekt. Mit seinem Sohn Aidan, damals noch ein Teenager, pflanzt er die neuen Weinberge. Während er die drei Jahre abwartet, bis die Reben tragen, beginnt er, die Trauben seines Vaters Donato zu verarbeiten, und entdeckt die Schaumweinbereitung und den Metodo Classico.`);

T("st.2h",
  `2018 — Gli anni dello "château garage"`,
  `2018 — The "château garage" years`,
  `2018 — Die Jahre der „Château Garage“`);

T("st.2p",
  `Al 2018 risale la nostra prima vinificazione, e da allora non abbiamo più smesso. Eric, nipote di Filippo e cugino di Aidan, inizia a partecipare alle vendemmie e BiòSS prende finalmente forma. Partiamo come garagisti: è tra le mura del nostro vecchio garage che sperimentiamo, impariamo e ci facciamo le ossa, vendemmia dopo vendemmia.`,
  `Our first vintage dates back to 2018, and we haven’t stopped since. Eric, Filippo’s nephew and Aidan’s cousin, starts joining the harvests and BiòSS finally takes shape. We start out as garagistes: within the walls of our old garage we experiment, learn and cut our teeth, harvest after harvest.`,
  `2018 machen wir unseren ersten Wein, und seitdem haben wir nicht mehr aufgehört. Eric, Filippos Neffe und Aidans Cousin, hilft bei der Lese mit, und BiòSS nimmt endlich Gestalt an. Wir beginnen als Garagisten: Zwischen den Wänden unserer alten Garage experimentieren wir, lernen und sammeln Erfahrung, Lese für Lese.`);

T("st.3h",
  `2025 — La nuova cantina`,
  `2025 — The new winery`,
  `2025 — Der neue Keller`);

T("st.3p",
  `Con la fine dei lavori della nuova cantina compiamo il salto definitivo: gli esordi da garagisti lasciano il posto a una realtà strutturata e pronta per il futuro.`,
  `With the new winery finished, we take the final leap: our garagiste beginnings give way to a well-organised winery, ready for the future.`,
  `Mit der Fertigstellung des neuen Kellers wagen wir den entscheidenden Schritt: Aus den Anfängen in der Garage wird ein solides Weingut, bereit für die Zukunft.`);

T("og.h",
  `Oggi`,
  `Today`,
  `Heute`);

T("og.p",
  `Dal 2025 siamo Filippo, Aidan ed Eric: una famiglia prima ancora che una squadra, unita da un'idea precisa di artigianalità. Insieme produciamo circa 25.000 bottiglie l'anno, seguendo in prima persona ogni passaggio. Che si tratti di guidare il trattore, lavorare in cantina o gestire l'ufficio, ogni singolo gesto porta la nostra firma.`,
  `Since 2025 we have been Filippo, Aidan and Eric: a family before we are a team, united by a clear idea of craftsmanship. Together we make about 25,000 bottles a year, following every step ourselves. Whether it’s driving the tractor, working in the cellar or running the office, every single gesture bears our signature.`,
  `Seit 2025 sind wir Filippo, Aidan und Eric: zuerst eine Familie, dann ein Team, verbunden durch eine klare Vorstellung von Handwerk. Gemeinsam erzeugen wir rund 25.000 Flaschen im Jahr und begleiten jeden Schritt selbst. Ob auf dem Traktor, im Keller oder im Büro: Jeder einzelne Handgriff trägt unsere Handschrift.`);

T("vi.h",
  `Visite e degustazioni`,
  `Visits and tastings`,
  `Besuche und Verkostungen`);

T("vi.p",
  `Vieni a trovarci in cantina! Tra passeggiate in vigna e visita in cantina vi raccontiamo la nostra storia, la nostra filosofia e tutto il dietro le quinte delle nostre creazioni. Ovviamente accompagnato da calici di vino e piccoli stuzzichi. Il nostro Metodo Classico va gustato in compagnia!`,
  `Come and visit us at the winery! With a walk through the vineyard and a tour of the cellar, we’ll tell you our story, our philosophy and everything that goes on behind the scenes of our wines. With glasses of wine and small bites, of course. Our Metodo Classico is meant to be enjoyed in good company!`,
  `Besucht uns im Weingut! Bei einem Spaziergang durch die Reben und einem Rundgang durch den Keller erzählen wir euch unsere Geschichte, unsere Philosophie und alles, was hinter unseren Weinen steckt. Natürlich bei einem Glas Wein und kleinen Häppchen. Unser Metodo Classico schmeckt am besten in guter Gesellschaft!`);

T("co.h",
  `Contatti`,
  `Contact`,
  `Kontakt`);

T("vp.o1p",
  `<p>Le nostre degustazioni vogliono essere un momento per sbirciare dietro le quinte, raccontarvi i nostri vini e la nostra filosofia: un luogo di incontro, scambio e scoperta.</p><p>Le degustazioni si tengono in cantina, il cuore delle nostre creazioni. Ad accogliervi troverete noi, i vignaioli e qualche stuzzico da mangiare (se ci avvisate per tempo proponiamo accompagnamenti ancora più stuzzicanti).</p>`,
  `<p>Our tastings are a chance to take a peek behind the scenes and tell you about our wines and our philosophy: a place of exchange and discovery.</p><p>Tastings take place in the cellar, where our wines are born. You’ll be welcomed by us, the winegrowers, with a few small bites to eat (let us know in advance and we’ll prepare something even more tempting).</p>`,
  `<p>Unsere Verkostungen sind ein Blick hinter die Kulissen: Wir erzählen euch von unseren Weinen und unserer Philosophie – ein Ort der Begegnung, des Austauschs und der Entdeckung.</p><p>Die Verkostungen finden im Weinkeller statt, dem Herzen unserer Weine. Empfangen werdet ihr von uns Winzern und mit ein paar kleinen Häppchen (wenn ihr uns rechtzeitig Bescheid gebt, bereiten wir noch verlockendere Begleitungen vor).</p>`);

T("vp.lingue",
  `Per informazioni e prenotazioni`,
  `For information and bookings`,
  `Für Informationen und Buchungen`);

T("vi.motto",
  `«Esistiamo per godere. Per interpretare e assaporare il nostro terroir. Per imbottigliare quel connubio di arte, natura e passione che nasce in vigna e si esprime nel calice. […]<br>La bellezza è un'armonia tale che nulla può essere modificato se non in peggio.»`,
  `«We exist to enjoy. To interpret and savour our terroir. To bottle that union of art, nature and passion that is born in the vineyard and expressed in the glass. […]<br>Beauty is a harmony such that nothing can be changed except for the worse.»`,
  `„Wir existieren, um zu genießen. Um unser Terroir zu deuten und auszukosten. Um jene Verbindung von Kunst, Natur und Leidenschaft in Flaschen zu füllen, die im Weinberg entsteht und sich im Glas ausdrückt. […]<br>Schönheit ist eine Harmonie, bei der nichts verändert werden kann, ohne sie zu verschlechtern.“`);

T("sc.1p",
  `<p>Ogni annata ha una voce propria. Scegliamo di non assemblare vendemmie diverse per lasciare che ciascuna racconti la sua storia: le sue piogge, le sue notti calde, le sue difficoltà e le sue grazie. Ogni bottiglia è millesimata perché nasce dall’incontro tra l'annata e la nostra interpretazione.</p><p>È una scelta scomoda. Ogni vendemmia diventa una sfida in tre atti: osservare, comprendere e dare forma a ciò che il vigneto ci consegna. Non cerchiamo vini identici, ma un’espressione del nostro territorio ogni volta riconoscibile e compiuta, capace di unire il carattere dell’annata al piacere del calice. Questo è quello che firmiamo. Questo è quello che racchiudiamo in bottiglia.</p>`,
  `<p>Every vintage has a voice of its own. We choose not to blend different harvests, so that each one can tell its own story: its rains, its warm nights, its hardships and its moments of grace. Every bottle is a single-vintage wine, born where the year meets our interpretation of it.</p><p>It isn’t the comfortable choice. Every harvest becomes a challenge in three acts: observing, understanding and giving shape to what the vineyard hands us. We’re not chasing identical wines. We want an expression of our land that is recognisable and complete every time, bringing together the character of the vintage and the pleasure of the glass. This is what we put our name to. This is what we seal in the bottle.</p>`,
  `<p>Jeder Jahrgang hat seine eigene Stimme. Wir verschneiden bewusst keine verschiedenen Lesen, damit jede ihre eigene Geschichte erzählen kann: ihren Regen, ihre warmen Nächte, ihre Mühen und ihre Glücksmomente. Jede Flasche ist ein Jahrgangswein, weil sie aus der Begegnung zwischen dem Jahrgang und unserer Interpretation entsteht.</p><p>Es ist eine unbequeme Entscheidung. Jede Lese wird zu einer Herausforderung in drei Akten: beobachten, verstehen und dem, was uns der Weinberg anvertraut, Form geben. Wir suchen keine identischen Weine, sondern einen Ausdruck unseres Terroirs, der jedes Mal wiedererkennbar und vollendet ist und den Charakter des Jahrgangs mit dem Genuss im Glas verbindet. Dafür stehen wir mit unserem Namen. Das ist es, was wir in die Flasche bringen.</p>`);

T("wi.d6",
  `Grasparossa ancestrale. Frizzante, rosso, tannico. La pecora nera del gruppo. Nasce per sgrassare il brodo dei tortellini.<br>Suona come London Calling - The Clash`,
  `Ancestral Grasparossa. Sparkling, red, tannic. The black sheep of the family. Made to cut through the richness of tortellini in brodo.<br>Sounds like London Calling - The Clash`,
  `Grasparossa nach der Ancestrale-Methode. Perlend, rot, tanninreich. Das schwarze Schaf der Familie. Geboren, um der Tortellini-Brühe das Fett zu nehmen.<br>Klingt wie London Calling - The Clash`);

T("ct.h",
  `Contatti`,
  `Contact`,
  `Kontakt`);

T("pr.h",
  `Privacy`,
  `Privacy`,
  `Datenschutz`);

T("do.h",
  `Domani`,
  `Tomorrow`,
  `Morgen`);

/* PROVA: Mulsum in numeri */
T("mu.num", `Il Mulsum in numeri`, `Mulsum in numbers`, `Mulsum in Zahlen`);
T("mu.l1", `api, nei nostri 10 alveari`, `bees, in our 10 hives`, `Bienen in unseren 10 Bienenstöcken`);
T("mu.l2", `bollicine in ogni bottiglia di Mulsum`, `bubbles in every bottle of Mulsum`, `Bläschen in jeder Flasche Mulsum`);
T("mu.l3", `bollicine l'anno, in circa 400 bottiglie`, `bubbles a year, in about 400 bottles`, `Bläschen im Jahr, in rund 400 Flaschen`);
T("mu.l4", `bollicine, almeno, nate da ogni BiòSS-ape`, `bubbles, at least, from every BiòSS bee`, `Bläschen, mindestens, von jeder BiòSS-Biene`);

/* >>> PROVA pagina vino (generato) */
T("52-9.suona", "Suona come: Helter Skelter - The Beatles", "Sounds like: Helter Skelter - The Beatles", "Klingt wie: Helter Skelter - The Beatles");
T("52-9.vetrina", "Il Trebbiano Modenese dà l'acidità. Il Trebbiano di Spagna ci mette la ciccia. Metodo Classico. Fresco, agrumato e spaziale sui lunghi affinamenti.", "Trebbiano Modenese brings the acidity. Trebbiano di Spagna adds the flesh. Metodo Classico. Fresh, citrusy and out of this world after long ageing.", "Der Trebbiano Modenese bringt die Säure. Der Trebbiano di Spagna bringt Fleisch auf die Rippen. Metodo Classico. Frisch, zitrusfruchtig – und nach langer Reife einfach galaktisch.");
T("150-9-blanc-de-noirs.suona", "Suona come: Walk on the Wild Side - Lou Reed", "Sounds like: Walk on the Wild Side - Lou Reed", "Klingt wie: Walk on the Wild Side - Lou Reed");
T("150-9-blanc-de-noirs.vetrina", "Grasparossa. Metodo Classico. Ma blanc de noirs. Se non te lo dicono sembra di bere champagne.", "Grasparossa. Metodo Classico. But blanc de noirs. If nobody tells you, you would think you were drinking Champagne.", "Grasparossa. Metodo Classico. Aber Blanc de Noirs. Wenn es dir niemand sagt, glaubst du, Champagner zu trinken.");
T("150-9-rose.suona", "Suona come: Foxy Lady - Jimi Hendrix", "Sounds like: Foxy Lady - Jimi Hendrix", "Klingt wie: Foxy Lady - Jimi Hendrix");
T("150-9-rose.vetrina", "Grasparossa. Metodo Classico. Rosé nature. Perfetto per ogni situazione, dal pranzo alla cena all'aperitivo.", "Grasparossa. Metodo Classico. Rosé nature. Perfect for any occasion, from lunch to dinner to aperitivo.", "Grasparossa. Metodo Classico. Rosé nature. Perfekt für jede Gelegenheit, vom Mittagessen über das Abendessen bis zum Aperitif.");
T("711-25.suona", "Suona come: Ziggy Stardust - David Bowie", "Sounds like: Ziggy Stardust - David Bowie", "Klingt wie: Ziggy Stardust - David Bowie");
T("711-25.vetrina", "Sorbara. Metodo Classico. Fresco ma morbido. Strano perché fatto in collina.", "Sorbara. Metodo Classico. Fresh yet soft. Unusual, because it is made in the hills.", "Sorbara. Metodo Classico. Frisch, aber weich. Ungewöhnlich, weil er in den Hügeln entsteht.");
T("150-9-711-25.suona", "Suona come: Anti-Pope - The Damned", "Sounds like: Anti-Pope - The Damned", "Klingt wie: Anti-Pope - The Damned");
T("150-9-711-25.vetrina", "Grasparossa e Sorbara maritati, non assemblati. Metodo Classico. Detto anche Satana in Chiesa. Non si poteva fare ma l'abbiamo fatto.", "Grasparossa and Sorbara married, not blended. Metodo Classico. Also known as Satan in Church. It couldn't be done, but we did it.", "Grasparossa und Sorbara – vermählt, nicht verschnitten. Metodo Classico. Auch „Satan in der Kirche“ genannt. Eigentlich undenkbar – wir haben es trotzdem getan.");
T("affinato.suona", "Suona come: London Calling - The Clash", "Sounds like: London Calling - The Clash", "Klingt wie: London Calling - The Clash");
T("affinato.vetrina", "Grasparossa ancestrale. Frizzante, rosso, tannico. La pecora nera del gruppo. Nasce per sgrassare il brodo dei tortellini.", "Ancestral Grasparossa. Sparkling, red, tannic. The black sheep of the family. Made to cut through the richness of tortellini in brodo.", "Grasparossa nach der Ancestrale-Methode. Perlend, rot, tanninreich. Das schwarze Schaf der Familie. Geboren, um der Tortellini-Brühe das Fett zu nehmen.");
/* <<< PROVA pagina vino */
