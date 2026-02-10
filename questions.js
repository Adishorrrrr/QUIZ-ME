// questions.js
// =========================
// INTREBARI QUIZ – Materiale Electrotehnice
// Primele 10 (varianta 2)
// =========================

const QUESTIONS = [

  // 1
  {
    type: "single",
    question: "Legatura ionica este:",
    options: [
      { id: "A", text: "O legatura slaba" },
      { id: "B", text: "este o forma extrema de legatura covalenta nelocalizata" },
      { id: "C", text: "O legatura interatomica" },
      { id: "D", text: "Se intalneste la parafina, vaselina, etc." }
    ],
    correct: ["C"]
  },

  // 2
  {
    type: "single",
    question: "Cristalul ideal:",
    options: [
      { id: "A", text: "Prezinta anomalii de densitate si vascozitate" },
      { id: "B", text: "Se poate intalni la -273.15°C" },
      { id: "C", text: "Nu prezinta defecte de retea" },
      { id: "D", text: "Este un mediu continuu" }
    ],
    correct: ["B"]
  },

  // 3
  {
    type: "enumTokens",
    question: "Indicati cele sapte sisteme de cristalizare tridimensionale (nu conteaza ordinea).",
    hint: "Scrie elementele separate prin virgula sau Enter.",
    expectedAnyOf: [
      ["hexagonal"],
      ["cubic", "cubica"],
      ["tetragonal", "tetragonala"],
      ["romboedric", "romboetric", "rombohedral"],
      ["rombic", "ortorombic", "ortorombica"],
      ["monoclinic"],
      ["triclinic"]
    ],
    requiredCount: 7
  },

  // 4
  {
    type: "definition",
    question: "Definiti dielectricii.",
    correctText:
      "Cu sensul originar al cuvantului este un material rau conductor de electricitate, dar in literatura de specialitate ar fi denumit ca un material care prezinta stari de polarizatie."
  },

  // 5
  {
    type: "definition",
    question: "Enumerati patru functii de utilizare pe care le poate indeplini un dielectric.",
    correctText:
      "Izolarea circuitelor electrice ale masinilor si aparatelor fata de circuitele magnetice, fata de masa, fata de pamant, si ca dielectrici pentru condensatoare."
  },

  // 6
  {
    type: "multi",
    question: "Legatura ionica este o legatura:",
    options: [
      { id: "A", text: "interatomica" },
      { id: "B", text: "covalenta" },
      { id: "C", text: "primara" },
      { id: "D", text: "slaba" }
    ],
    correct: ["A", "C"]
  },

  // 7
  {
    type: "single",
    question: "Corpurile cu legatura metalica au:",
    options: [
      { id: "A", text: "energie de coeziune mica" },
      { id: "B", text: "conductivitate termica scazuta" },
      { id: "C", text: "conductivitate electrica scazuta" },
      { id: "D", text: "au duritate mare" }
    ],
    correct: ["D"]
  },

  // 8
  {
    type: "enumTokens",
    question: "Tipurile starii mezomorfe:",
    expectedAnyOf: [
      ["nematica"],
      ["smectica"],
      ["colesterica"]
    ],
    requiredCount: 3
  },

  // 9
  {
    type: "single",
    question: "Defectul simplu este de tip:",
    options: [
      { id: "A", text: "Townsend" },
      { id: "B", text: "Peak" },
      { id: "C", text: "Frenkel" },
      { id: "D", text: "Schottky" }
    ],
    correct: ["D"]
  },

  // 10
  {
    type: "single",
    question: "Una din functiile de utilizare pe care o poate indeplini un dielectric este:",
    options: [
      { id: "A", text: "De conducere" },
      { id: "B", text: "De relatie" },
      { id: "C", text: "Parametrice" },
      { id: "D", text: "De gradul al II-lea" }
    ],
    correct: ["C"]
  },
  // 11
  {
    type: "enumTokens",
    question: "Enumerați cele patru caracteristici ale materialelor electroizolante.",
    expectedAnyOf: [
      ["permitivitate electrica relativa"],
      ["rezistivitatea de volum"],
      ["rezistivitatea de suprafata"],
      ["factorul de pierderi"],
      ["rigiditatea dielectrica"]
    ],
    requiredCount: 4
  },

  // 12
  {
    type: "single",
    question: "În funcție de procesul de obținere, electreții pot fi:",
    options: [
      { id: "A", text: "Megaelectreți" },
      { id: "B", text: "Pseudoelectreți" },
      { id: "C", text: "Nanoelectreți" },
      { id: "D", text: "Superelectreți" }
    ],
    correct: ["B"]
  },

  // 13
  {
    type: "definition",
    question: "Când se produce fenomenul de străpungere?",
    correctText:
      "Fenomenul de străpungere apare doar când se întrece tensiunea numită tensiunea de străpungere și când intensitatea câmpului electric este cel puțin egală cu rigiditatea dielectrică."
  },

  // 14
  {
    type: "single",
    question: "Una din teoriile străpungerii lichidelor electroizolante este:",
    options: [
      { id: "A", text: "Teoria relativității" },
      { id: "B", text: "Teoria cunoașterii" },
      { id: "C", text: "Teoriile fenomenologice" },
      { id: "D", text: "Teoriile epistemologice" }
    ],
    correct: ["C"]
  },

  // 15
  {
    type: "single",
    question: "Una din solicitările la care sunt supuse materialele electroizolante în exploatare este:",
    options: [
      { id: "A", text: "Psihică" },
      { id: "B", text: "Emoțională" },
      { id: "C", text: "Exoterică" },
      { id: "D", text: "De mediu" }
    ],
    correct: ["D"]
  },

  // 16
  {
    type: "single",
    question: "Clasificarea după stabilitatea termică împarte materialele electroizolante în:",
    options: [
      { id: "A", text: "14 clase de izolație" },
      { id: "B", text: "7 clase de izolație" },
      { id: "C", text: "6 clase de izolație" },
      { id: "D", text: "8 clase de izolație" }
    ],
    correct: ["B"]
  },

  // 17
  {
    type: "single",
    question: "Unul din gazele electroizolante este:",
    options: [
      { id: "A", text: "Tetrafluorura de sulf" },
      { id: "B", text: "Bifluorura de sulf" },
      { id: "C", text: "Trifluorura de sulf" },
      { id: "D", text: "Hexafluorura de sulf" }
    ],
    correct: ["D"]
  },

  // 18
  {
    type: "definition",
    question: "Uleiurile minerale sunt:",
    correctText:
      "Uleiurile minerale sunt dielectrici lichizi cu cea mai mare utilizare în industria electrotehnică, obținuți prin distilare din țiței urmată de rafinare cu acid sulfuric."
  },

  // 19
  {
    type: "definition",
    question: "Uleiurile sintetice sunt:",
    correctText:
      "Uleiurile sintetice sunt uleiuri care le înlocuiesc pe cele minerale și au calități mult mai superioare din punct de vedere dielectric și al prețului, dar prezintă și mai multe dezavantaje."
  },

  // 20
  {
    type: "enumTokens",
    question: "Enumerați trei tipuri de produse pe bază de celuloză.",
    expectedAnyOf: [
      ["hartia de cablu"],
      ["hartia de condensator"],
      ["hartia kraft"],
      ["hartia japoneza"],
      ["prespanul"],
      ["firele"],
      ["tesaturile"]
    ],
    requiredCount: 3
  },

  // 21
  {
    type: "single",
    question: "Factorul de pierderi:",
    options: [
      { id: "A", text: "Este legat de fenomenul de conducție" },
      { id: "B", text: "Este legat de fenomenul de conducție și de cel de polarizație" },
      { id: "C", text: "Este legat de fenomenul de polarizație" },
      { id: "D", text: "Este o caracteristică a conductoarelor" }
    ],
    correct: ["B"]
  },

  // 22
  {
    type: "single",
    question: "Electreții:",
    options: [
      { id: "A", text: "Sunt materiale bune conducătoare de electricitate" },
      { id: "B", text: "Sunt analogi magneților permanenți" },
      { id: "C", text: "Nu produc câmp electrostatic în spațiul din jurul lor" },
      { id: "D", text: "Nu prezintă polarizație remanentă de lungă durată" }
    ],
    correct: ["B"]
  },

  // 23
  {
    type: "enumTokens",
    question: "Enumerați tipurile de electreți.",
    expectedAnyOf: [
      ["termoelectreti"],
      ["fotoelectreti"],
      ["pseudoelectreti"],
      ["triboelectreti"]
    ],
    requiredCount: 4
  },

  // 24
  {
    type: "single",
    question: "Teoria ionizării a fost elaborată de:",
    options: [
      { id: "A", text: "Schottky" },
      { id: "B", text: "Townsend" },
      { id: "C", text: "Frenkel" },
      { id: "D", text: "Peek" }
    ],
    correct: ["D"]
  },

  // 25
  {
    type: "enumTokens",
    question: "Enumerați două fenomene chimice care produc îmbătrânirea materialelor electroizolante.",
    expectedAnyOf: [
      ["oxidarea"],
      ["evaporarea"],
      ["hidroliza"],
      ["depolimerizarea"]
    ],
    requiredCount: 2
  },

  // 26
  {
    type: "enumTokens",
    question: "Enumerați tipurile de uleiuri minerale.",
    expectedAnyOf: [
      ["sellacul"],
      ["colofoniul"],
      ["chihlimbarul"]
    ],
    requiredCount: 3
  },
  // 28
  {
    type: "enumTokens",
    question: "Enumerați stările de agregare ale corpurilor.",
    expectedAnyOf: [
      ["solid"],
      ["lichid"],
      ["gazos"],
      ["plasma"],
      ["materie hiperdensa"]
    ],
    requiredCount: 5
  },

  // 29
  {
    type: "enumTokens",
    question: "Care sunt funcțiile pe care le pot îndeplini dielectricii?",
    expectedAnyOf: [
      ["izolanti electrici"],
      ["semiconductori"]
    ],
    requiredCount: 2
  },

  // 30
  {
    type: "enumTokens",
    question: "Ce sisteme derivă din sistemul cubic?",
    expectedAnyOf: [
      ["cubul simplu"],
      ["cubul cu fete centrate"],
      ["cubul cu volum centrat"]
    ],
    requiredCount: 3
  },

  // 31
  {
    type: "definition",
    question: "Cum se produce fenomenul de străpungere?",
    correctText:
      "Fenomenul de străpungere apare doar când se întrece tensiunea numită tensiunea de străpungere și când intensitatea câmpului electric este cel puțin egală cu rigiditatea dielectrică."
  },

  // 32
  {
    type: "enumTokens",
    question: "Care sunt factorii care influențează valoarea rigidității dielectrice?",
    expectedAnyOf: [
      ["tensiunea de strapungere"],
      ["grosimea materialului dintre electrozi"]
    ],
    requiredCount: 2
  },

  // 33
  {
    type: "enumTokens",
    question: "Câte tipuri de ulei mineral se cunosc?",
    expectedAnyOf: [
      ["ulei de transformator"],
      ["ulei de cablu"],
      ["ulei de condensator"]
    ],
    requiredCount: 3
  },

  // 34
  {
    type: "enumTokens",
    question: "Menționați care tipuri de legături sunt puternice.",
    expectedAnyOf: [
      ["ionica"],
      ["covalenta"],
      ["metalica"]
    ],
    requiredCount: 3
  },

  // 35
  {
    type: "enumTokens",
    question: "Enumerați principalele solicitări la care sunt supuse materialele electroizolante în exploatare.",
    expectedAnyOf: [
      ["electrice"],
      ["mecanice"],
      ["chimice"],
      ["termice"]
    ],
    requiredCount: 4
  },

  // 36
  {
    type: "enumTokens",
    question: "Care sunt tipurile de defecte punctuale?",
    expectedAnyOf: [
      ["schottky"],
      ["frenkel"]
    ],
    requiredCount: 2
  },

  // 37
  {
    type: "definition",
    question: "Definiți, din punct de vedere chimic, uleiul mineral.",
    correctText:
      "Uleiul mineral este din punct de vedere chimic un amestec de hidrocarburi naftenice, aromatice și parafinice."
  },

  // 38
  {
    type: "enumTokens",
    question: "Care sunt fenomenele care produc îmbătrânirea?",
    expectedAnyOf: [
      ["oxidarea"],
      ["evaporarea"],
      ["hidroliza"],
      ["depolimerizarea"]
    ],
    requiredCount: 4
  },

  // 39
  {
    type: "enumTokens",
    question: "Enumerați trei tipuri de legături chimice.",
    expectedAnyOf: [
      ["covalenta"],
      ["ionica"],
      ["metalica"]
    ],
    requiredCount: 3
  },

  // 40
  {
    type: "enumTokens",
    question: "Menționați două caracteristici electrice ale materialelor izolante.",
    expectedAnyOf: [
      ["permitivitatea dielectrica relativa"],
      ["factorul de pierderi"]
    ],
    requiredCount: 2
  },

  // 41
  {
    type: "enumTokens",
    question: "Care sunt tipurile de uleiuri sintetice cunoscute?",
    expectedAnyOf: [
      ["fluorurate"],
      ["siliconice"],
      ["clorurate"]
    ],
    requiredCount: 3
  },

  // 42
  {
    type: "enumTokens",
    question: "Enumerați trei tipuri de legături chimice.",
    expectedAnyOf: [
      ["ionica"],
      ["covalenta"],
      ["metalica"],
      ["van der waals"],
      ["de hidrogen"]
    ],
    requiredCount: 3
  },

  // 43
  {
    type: "enumTokens",
    question: "Menționați două caracteristici electrice ale materialelor izolante.",
    expectedAnyOf: [
      ["permitivitatea dielectrica relativa"],
      ["factorul de pierderi"]
    ],
    requiredCount: 2
  },

  // 44
  {
    type: "enumTokens",
    question: "Cum se clasifică dielectricii, în funcție de structura microscopică?",
    expectedAnyOf: [
      ["cristalina"],
      ["amorfa"],
      ["mezomorfa"]
    ],
    requiredCount: 3
  },

  // 45
  {
    type: "enumTokens",
    question: "Care sunt fenomenele care produc îmbătrânirea materialelor electroizolante?",
    expectedAnyOf: [
      ["oxidarea"],
      ["evaporarea"],
      ["hidroliza"],
      ["depolimerizarea"]
    ],
    requiredCount: 4,
    hint:
      "Îmbătrânirea materialelor electroizolante este un proces complex determinat de acțiunea simultană a mai multor fenomene chimice și fizice."
  },

  // 46
  {
    type: "enumTokens",
    question: "Enumerați sistemele de cristalizare.",
    expectedAnyOf: [
      ["hexagonal"],
      ["cubic"],
      ["tetragonal"],
      ["romboedric"],
      ["rombic"],
      ["monoclinic"],
      ["triclinic"]
    ],
    requiredCount: 7,
    hint:
      "În funcție de valorile parametrilor de rețea a, b și c, se disting în total 14 tipuri de rețele cristaline."
  },

  // 47
  {
    type: "definition",
    question: "Cum se numesc liniile drepte ale rețelei cristaline?",
    correctText: "Liniile drepte ale rețelei cristaline se numesc linii reticulare."
  },

  // 48
  {
    type: "enumTokens",
    question: "Menționați teoriile străpungerii.",
    expectedAnyOf: [
      ["ionizarii"],
      ["strapungerii termice"],
      ["strapungerii pur electrice"],
      ["fenomenologice"]
    ],
    requiredCount: 4
  },

  // 49
  {
    type: "enumTokens",
    question: "Clasificați electreții, în funcție de procedeu de obținere.",
    expectedAnyOf: [
      ["termoelectreti"],
      ["fotoelectreti"],
      ["pseudoelectreti"],
      ["triboelectreti"]
    ],
    requiredCount: 4
  },

  // 50
  {
    type: "enumTokens",
    question: "Care sunt tipurile de uleiuri sintetice cunoscute?",
    expectedAnyOf: [
      ["clorurate"],
      ["fluorurate"],
      ["siliconice"]
    ],
    requiredCount: 3
  },

  // 51
  {
    type: "enumTokens",
    question: "Specificați care sunt materialele electroizolante gazoase.",
    expectedAnyOf: [
      ["hexafluorura de sulf"],
      ["perfluorcarbonii"],
      ["diclordifluormetanul"]
    ],
    requiredCount: 3
  },
  // LEGATURI SLABE – enumeratie
  {
    type: "enumTokens",
    question: "Enumerați legăturile chimice slabe.",
    expectedAnyOf: [
      ["van der waals"],
      ["de hidrogen"]
    ],
    requiredCount: 2
  },

  // Conducția electronică la legătura ionică
  {
    type: "single",
    question: "Conducția electronică în cazul legăturii ionice este:",
    options: [
      { id: "A", text: "foarte bună" },
      { id: "B", text: "bună" },
      { id: "C", text: "moderată" },
      { id: "D", text: "slabă" }
    ],
    correct: ["D"]
  },

  // Permitivitatea electrică la legătura covalentă
  {
    type: "single",
    question: "Permitivitatea electrică a materialelor cu legătură covalentă are valori:",
    options: [
      { id: "A", text: "foarte mici" },
      { id: "B", text: "mici" },
      { id: "C", text: "mari" },
      { id: "D", text: "variabile, fără legătură cu tipul legăturii" }
    ],
    correct: ["C"]
  },

  // Energia de coeziune Van der Waals
  {
    type: "single",
    question: "Energia de coeziune a legăturii Van der Waals este:",
    options: [
      { id: "A", text: "foarte mare" },
      { id: "B", text: "mare" },
      { id: "C", text: "medie" },
      { id: "D", text: "mică" }
    ],
    correct: ["D"]
  },

  // Anomalii la legătura de hidrogen
  {
    type: "single",
    question: "Prezența legăturii de hidrogen determină apariția unor anomalii de:",
    options: [
      { id: "A", text: "conductivitate electrică și termică" },
      { id: "B", text: "rigiditate dielectrică și polarizare" },
      { id: "C", text: "punct de topire și punct de fierbere" },
      { id: "D", text: "densitate și vâscozitate" }
    ],
    correct: ["D"]
  },
  // Starea cristalina
  {
    type: "single",
    question: "Materialele aflate în stare cristalină se caracterizează prin:",
    options: [
      { id: "A", text: "structură dezordonată și punct de topire imprecis" },
      { id: "B", text: "ordine doar pe distanțe mici" },
      { id: "C", text: "tranziție continuă solid–lichid" },
      { id: "D", text: "ordine pe distanțe mari și punct de topire net" }
    ],
    correct: ["D"]
  },

  // Starea amorfa
  {
    type: "single",
    question: "Materialele aflate în stare amorfă se caracterizează prin:",
    options: [
      { id: "A", text: "rețea cristalină bine definită" },
      { id: "B", text: "punct de topire net și simetrie de rețea" },
      { id: "C", text: "ordine pe distanțe mari" },
      { id: "D", text: "energie liberă a corpului și lipsa punctului de topire net" }
    ],
    correct: ["D"]
  },

  // Tipurile starii solide
  {
    type: "enumTokens",
    question: "Enumerați tipurile stării solide.",
    expectedAnyOf: [
      ["cristalina"],
      ["amorfa"],
      ["mezomorfa"]
    ],
    requiredCount: 3
  },
  // Nodurile retelei cristaline
  {
    type: "single",
    question: "Cum se numesc punctele de intersecție dintre liniile drepte ale rețelei cristaline?",
    options: [
      { id: "A", text: "axe cristalografice" },
      { id: "B", text: "nodurile rețelei cristaline" },
      { id: "C", text: "parametrii de rețea" },
      { id: "D", text: "celulele elementare" }
    ],
    correct: ["B"]
  },

  // Constanta retelei cristaline
  {
    type: "single",
    question: "Cum se numește distanța α dintre liniile drepte ale rețelei cristaline?",
    options: [
      { id: "A", text: "parametrul de rețea" },
      { id: "B", text: "axa cristalografică" },
      { id: "C", text: "constanta rețelei cristaline" },
      { id: "D", text: "volumul celulei elementare" }
    ],
    correct: ["C"]
  },

  // Tipuri de cristale
  {
    type: "enumTokens",
    question: "Ce tipuri de cristale există?",
    expectedAnyOf: [
      ["atomice"],
      ["moleculare"],
      ["ionice"]
    ],
    requiredCount: 3
  },

  // Tipuri de defecte
  {
    type: "enumTokens",
    question: "Enumerați tipurile de defecte cristaline.",
    expectedAnyOf: [
      ["punctuale"],
      ["liniare"],
      ["de suprafata"],
      ["de volum"]
    ],
    requiredCount: 4
  },

  // Defect simplu si defect dublu
  {
    type: "single",
    question: "Care este defectul simplu și care este defectul dublu?",
    options: [
      { id: "A", text: "Frenkel – defect simplu, Schottky – defect dublu" },
      { id: "B", text: "Schottky – defect simplu, Frenkel – defect dublu" },
      { id: "C", text: "Schottky – defect liniar, Frenkel – defect de suprafață" },
      { id: "D", text: "Frenkel – defect de volum, Schottky – defect punctual" }
    ],
    correct: ["B"]
  },
  // Caracteristicile principale ale materialelor electroizolante
  {
    type: "single",
    question: "Caracteristicile principale ale materialelor electroizolante sunt:",
    options: [
      { id: "A", text: "conductivitate electrică mare și bandă Fermi îngustă" },
      { id: "B", text: "rezistivitate electrică mică și bandă Fermi largă" },
      { id: "C", text: "rezistivitate electrică mare și bandă interzisă Fermi de lățime mare" },
      { id: "D", text: "conductivitate ionicǎ și bandă de valență parțial ocupată" }
    ],
    correct: ["C"]
  },

  // Sinonim materiale electroizolante
  {
    type: "single",
    question: "Cum se mai numesc materialele electroizolante?",
    options: [
      { id: "A", text: "semiconductori" },
      { id: "B", text: "conductori" },
      { id: "C", text: "dielectrici" },
      { id: "D", text: "materiale magnetice" }
    ],
    correct: ["C"]
  },

  // Caracteristici dielectrici
  {
    type: "enumTokens",
    question: "Enumerați trei caracteristici ale dielectricilor (materialelor electroizolante).",
    expectedAnyOf: [
      ["conductia electrica"],
      ["valoarea rezistivitatii"],
      ["tipul de polarizatie"],
      ["starea de agregare"],
      ["structura macroscopica"],
      ["structura microscopica"]
    ],
    requiredCount: 3
  },

  // Functii de utilizare
  {
    type: "enumTokens",
    question: "Enumerați cinci funcții de utilizare ale materialelor electroizolante.",
    expectedAnyOf: [
      ["dielectric la condensatoare"],
      ["izolator electric"],
      ["traductor piezoelectric"],
      ["traductor electrooptic"],
      ["traductor de temperatura"],
      ["electret"],
      ["izotropi"],
      ["neliniare"],
      ["parametrice"]
    ],
    requiredCount: 5
  },

  // Fenomene in camp electric
  {
    type: "single",
    question: "La introducerea materialului izolant într-un câmp electric apar fenomenele de:",
    options: [
      { id: "A", text: "polarizare și magnetizare" },
      { id: "B", text: "conducție și polarizație" },
      { id: "C", text: "ionizare și străpungere" },
      { id: "D", text: "difuzie și recombinare" }
    ],
    correct: ["B"]
  },

  // Definitie electreti
  {
    type: "definition",
    question: "Electreții sunt:",
    correctText:
      "Materiale dielectrice care prezintă polarizație remanentă de lungă durată și produc câmp electrostatic în jurul lor, în lipsa surselor exterioare de câmp electric."
  },

  // Dielectrici speciali
  {
    type: "enumTokens",
    question: "Care sunt tipurile de dielectrici speciali?",
    expectedAnyOf: [
      ["feroelectrici"],
      ["piezoelectrici"],
      ["electreti"]
    ],
    requiredCount: 3
  },
  // Factorii care influenteaza rigiditatea dielectrica
  {
    type: "enumTokens",
    question: "Enumerați factorii care influențează valoarea rigidității dielectrice la materialele electroizolante.",
    expectedAnyOf: [
      ["materialul"],
      ["tensiunea de incercare"],
      ["mediul in care se face incercarea"],
      ["electrozii de incercare"]
    ],
    requiredCount: 4
  },

  // Teorii ale strapungerii lichidelor electroizolante
  {
    type: "enumTokens",
    question: "Care sunt teoriile ce stau la baza străpungerii lichidelor electroizolante?",
    expectedAnyOf: [
      ["teoria ionizarii"],
      ["teoria strapungerii pur electrice"],
      ["teoria strapungerii termice"],
      ["teoriile fenomenologice"]
    ],
    requiredCount: 4
  },

  // Solicitarea cu cea mai mare influenta la imbatranire
  {
    type: "single",
    question: "Care solicitare are cea mai mare influență asupra îmbătrânirii materialelor electroizolante?",
    options: [
      { id: "A", text: "solicitarea electrică" },
      { id: "B", text: "solicitarea mecanică" },
      { id: "C", text: "solicitarea chimică" },
      { id: "D", text: "solicitarea termică" }
    ],
    correct: ["D"]
  },

  // Metode de clasificare a materialelor electroizolante
  {
    type: "single",
    question: "Care este cea mai cunoscută, respectiv cea mai practică metodă de clasificare a materialelor electroizolante?",
    options: [
      { id: "A", text: "după structura microscopică, respectiv după starea de agregare" },
      { id: "B", text: "după compoziția chimică, respectiv după domeniul de utilizare" },
      { id: "C", text: "după stabilitatea termică, respectiv după indicii de performanță" },
      { id: "D", text: "după comportarea la solicitări mecanice, respectiv electrice" }
    ],
    correct: ["C"]
  },

  // Alte clasificari ale materialelor electroizolante
  {
    type: "enumTokens",
    question: "Enumerați alte clasificări ale materialelor electroizolante (dielectrici).",
    expectedAnyOf: [
      ["dupa compozitia chimica"],
      ["dupa starea de agregare"],
      ["dupa componenta principala a materialului finit"],
      ["dupa domeniul de utilizare"],
      ["dupa comportamentul la solicitari termice"]
    ],
    requiredCount: 3
  },

  // Functiile materialelor electroizolante gazoase
  {
    type: "single",
    question: "Care sunt funcțiile materialelor electroizolante gazoase?",
    options: [
      { id: "A", text: "izolant electric și mediu de transport al sarcinilor" },
      { id: "B", text: "mediu de răcire și mediu de transport mecanic" },
      { id: "C", text: "izolant electric, mediu de răcire și mediu de protecție împotriva coroziunii sau oxidării" },
      { id: "D", text: "mediu de ionizare și de străpungere controlată" }
    ],
    correct: ["C"]
  },

  // Gazele electronegative utilizate frecvent
  {
    type: "enumTokens",
    question: "Care sunt gazele electronegative folosite cel mai des?",
    expectedAnyOf: [
      ["hexafluorura de sulf"],
      ["perfluorcarbonii"],
      ["diclordifluormetanul"]
    ],
    requiredCount: 3
  },

  // Tipuri de uleiuri electroizolante
  {
    type: "single",
    question: "De câte tipuri sunt uleiurile electroizolante?",
    options: [
      { id: "A", text: "două tipuri: minerale și sintetice" },
      { id: "B", text: "două tipuri: naturale și sintetice" },
      { id: "C", text: "trei tipuri: minerale, vegetale și sintetice" },
      { id: "D", text: "un singur tip, în funcție de utilizare" }
    ],
    correct: ["B"]
  },

  // Uleiuri naturale
  {
    type: "single",
    question: "Care sunt uleiurile naturale utilizate ca materiale electroizolante?",
    options: [
      { id: "A", text: "uleiul mineral și uleiul siliconic" },
      { id: "B", text: "uleiul de transformator și uleiul sintetic" },
      { id: "C", text: "uleiul mineral și uleiul de ricin" },
      { id: "D", text: "uleiul vegetal și uleiul fluorurat" }
    ],
    correct: ["C"]
  },

  // Uleiuri sintetice
  {
    type: "enumTokens",
    question: "Care sunt uleiurile sintetice utilizate ca materiale electroizolante?",
    expectedAnyOf: [
      ["clorurate"],
      ["fluorurate"],
      ["siliconice"]
    ],
    requiredCount: 3
  },

  // Cauzele imbatranirii uleiului mineral
  {
    type: "enumTokens",
    question: "Enumerați cauzele îmbătrânirii uleiului mineral.",
    expectedAnyOf: [
      ["oxigen"],
      ["temperatura"],
      ["arc electric"],
      ["campuri electrice"],
      ["lumina"],
      ["unele solide"]
    ],
    requiredCount: 6
  },

  // Dezavantaje uleiuri sintetice
  {
    type: "enumTokens",
    question: "Enumerați dezavantajele uleiurilor sintetice.",
    expectedAnyOf: [
      ["imbatranire rapida"],
      ["inflamabilitate"],
      ["tendinta de oxidare"],
      ["pericol de explozie"]
    ],
    requiredCount: 4
  },

  // Tipuri de materiale electroizolante solide
  {
    type: "enumTokens",
    question: "Enumerați tipurile de materiale electroizolante solide.",
    expectedAnyOf: [
      ["organice"],
      ["anorganice"],
      ["de trecere"]
    ],
    requiredCount: 3
  },

  // Materiale electroizolante solide organice
  {
    type: "single",
    question: "Care sunt tipurile de materiale electroizolante solide organice?",
    options: [
      { id: "A", text: "micromoleculare și macromoleculare" },
      { id: "B", text: "naturale și sintetice" },
      { id: "C", text: "rigide și elastice" },
      { id: "D", text: "conductoare și izolante" }
    ],
    correct: ["A"]
  },

  // Bitumuri si asfalturi
  {
    type: "single",
    question: "Bitumurile și asfalturile sunt:",
    options: [
      { id: "A", text: "materiale anorganice cristaline" },
      { id: "B", text: "materiale organice macromoleculare" },
      { id: "C", text: "materiale organice micromoleculare" },
      { id: "D", text: "materiale electroizolante gazoase" }
    ],
    correct: ["C"]
  },

  // Ceruri si materiale ceroase
  {
    type: "single",
    question: "Cerurile și materialele ceroase sunt:",
    options: [
      { id: "A", text: "materiale organice macromoleculare" },
      { id: "B", text: "materiale organice micromoleculare" },
      { id: "C", text: "materiale anorganice amorfe" },
      { id: "D", text: "materiale de trecere" }
    ],
    correct: ["B"]
  },

  // Materiale organice macromoleculare
  {
    type: "enumTokens",
    question: "Enumerați materialele organice macromoleculare.",
    expectedAnyOf: [
      ["rasinile naturale"],
      ["rasinile sintetice"],
      ["celuloza"],
      ["derivatele celulozei"],
      ["cauciucurile"],
      ["elastomerii"]
    ],
    requiredCount: 5
  },

  // Definitie rasini naturale
  {
    type: "definition",
    question: "Ce sunt rășinile naturale?",
    correctText:
      "Rășinile naturale sunt amestecuri complexe de acizi rășinoși și hidrocarburi, cu indici de aciditate foarte mari și proprietăți dielectrice foarte bune, dar cu caracteristici mecanice și termice reduse."
  },

  // Clasificare rasini sintetice
  {
    type: "enumTokens",
    question: "În funcție de tipul de reacție, cum se împart rășinile sintetice?",
    expectedAnyOf: [
      ["polimerizare"],
      ["policondensare"],
      ["poliradiatie"]
    ],
    requiredCount: 3
  },

  // Definitie celuloza
  {
    type: "definition",
    question: "Ce este celuloza?",
    correctText: "Celuloza este un hidrat de carbon polimer."
  },

  // Derivatii celulozei
  {
    type: "enumTokens",
    question: "Care sunt derivații celulozei?",
    expectedAnyOf: [
      ["esteri"],
      ["eteri"]
    ],
    requiredCount: 2
  },

  // Produse obtinute cu ajutorul celulozei
  {
    type: "enumTokens",
    question: "Care sunt elementele obținute cu ajutorul celulozei?",
    expectedAnyOf: [
      ["hartia de cablu"],
      ["hartia de condensator"],
      ["hartia kraft"],
      ["hartia japoneza"],
      ["prespanul"],
      ["firele"],
      ["tesaturile"]
    ],
    requiredCount: 7
  }
];
