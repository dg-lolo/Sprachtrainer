// Aufgaben- und Regelbasis, exportiert aus dem Aufgaben-Editor
const G = typeof window !== 'undefined' ? window : globalThis;
G.TOPICS = [
 {
  "id": "komma",
  "name": "Kommas bei Nebensätzen",
  "rule": "Ein Nebensatz wird vom Hauptsatz durch Komma getrennt. Du erkennst ihn an der Einleitung (dass, weil, als, wenn, ob, nachdem, bis, obwohl, der/die/das als Relativpronomen) und am gebeugten Verb am Satzende. Ein Relativsatz mitten im Satz wird auf beiden Seiten abgetrennt. Ein „und“ allein verlangt in der Regel kein Komma."
 },
 {
  "id": "dass",
  "name": "das oder dass",
  "rule": "„dass“ ist eine Konjunktion und leitet einen Nebensatz ein. „das“ ist Artikel oder Pronomen. Probe: Lässt sich das Wort durch „dieses“ oder „welches“ ersetzen, schreibst du „das“."
 },
 {
  "id": "gks",
  "name": "Groß- und Kleinschreibung",
  "rule": "Nominalisierte Verben und Adjektive werden großgeschrieben. Erkennbar sind sie an Artikel, Präposition mit Artikel (beim, zum, im) oder unbestimmten Mengenwörtern (etwas, nichts, alles, viel). Tageszeiten nach heute, gestern, morgen werden großgeschrieben (heute Abend). Die höfliche Anrede „Sie“ wird großgeschrieben."
 },
 {
  "id": "hns",
  "name": "Haupt- und Nebensatz",
  "rule": "Im Nebensatz steht das gebeugte Verb am Ende. Er wird meist durch eine Konjunktion (weil, obwohl, dass, als, wenn, damit) oder ein Relativpronomen eingeleitet und kann nicht allein stehen. Ein Hauptsatz kann allein stehen, das gebeugte Verb steht an zweiter Stelle."
 },
 {
  "id": "kongr",
  "name": "Subjekt und Prädikat",
  "rule": "Das Prädikat ist das gebeugte Verb mit allen seinen Teilen (zum Beispiel „hat … gelesen“, „räumt … auf“, „muss … aufstehen“). Das Subjekt findest du mit der Frage „Wer oder was …?“. Es bestimmt Person und Zahl des Prädikats. Markiere die ganze Subjektgruppe mit Artikel, Adjektiven und Ergänzungen. Das Subjekt kann auch hinter dem Prädikat stehen. Ein Relativsatz hat sein eigenes Prädikat. Mit „du und …“ ist das Subjekt „ihr“, mit „ich und …“ ist es „wir“."
 },
 {
  "id": "komma2",
  "name": "Kommas bei Aufzählung, Infinitivgruppe und Einschub",
  "rule": "Aufzählungen: Gleichrangige Wörter oder Wortgruppen werden durch Komma getrennt, wenn kein „und“, „oder“, „sowie“ dazwischensteht. Bei „sowohl … als auch“ und „weder … noch“ steht kein Komma. Vor Gegensatzwörtern wie „aber“, „sondern“, „doch“ steht ein Komma. Infinitivgruppen (mit „zu“): Das Komma muss stehen, wenn die Gruppe mit „um“, „ohne“, „statt“, „anstatt“ oder „außer“ beginnt, von einem Nomen abhängt oder durch ein Wort wie „daran“, „darauf“, „dazu“ angekündigt wird. Sonst ist es freigestellt. Einschübe, Zusätze und Anreden mitten im Satz werden auf beiden Seiten durch Komma abgetrennt."
 },
 {
  "id": "gleich",
  "name": "seit/seid und wieder/wider",
  "rule": "„seit“ gibt den Beginn eines Zeitraums an (seit gestern, seit er hier ist). „seid“ ist eine Form von „sein“ (ihr seid); Probe: Passt „ihr wart“, schreibst du „seid“. „wieder“ bedeutet „erneut“ oder „zurück“ (wieder kommen). „wider“ bedeutet „gegen“ (wider Erwarten, wider den Willen); Probe: Passt „gegen“, schreibst du „wider“."
 },
 {
  "id": "gzs",
  "name": "Getrennt- und Zusammenschreibung",
  "rule": "Verben mit Verbzusatz (ab-, an-, auf-, aus-, ein-, mit-, teil-, statt-, vorbei- …) schreibt man im Infinitiv und im Nebensatz zusammen (abschalten, teilnehmen). Im Hauptsatz steht der Zusatz getrennt hinten (Er schaltet das Licht ab). Steht vor einem Nomen eine Präposition, schreibt man getrennt (an die Wand stellen, zu Hause). Viele feste Wendungen musst du dir merken: getrennt mit großem Nomen (des Weiteren, im Folgenden, im Voraus), getrennt (vor allem, nach wie vor, immer noch) oder zusammen (nichtsdestotrotz, zumindest, insgesamt). Im Zweifel hilft das Wörterbuch."
 },
 {
  "id": "schwierig",
  "name": "Schwierige Wörter",
  "rule": "Sprich schwierige Wörter in Silben, suche verwandte Wörter (Reparatur – reparieren) und prüfe, ob der Vokal kurz oder lang ist: kurz → Doppelkonsonant oder ss (Terrasse, Kuss), lang → einfacher Konsonant oder ß (Fuß, Straße). Wörter auf -nis haben im Singular ein einfaches s (Ergebnis, Kenntnis). Fremdwörter musst du dir als Wortbild merken (Rhythmus, Diphtherie, Portemonnaie). Im Zweifel schlägst du nach."
 }
];
G.TASKS = [
 {
  "id": "k1",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Ich",
   "weiß",
   "dass",
   "du",
   "recht",
   "hast."
  ],
  "required": [
   1
  ],
  "hint": "Welcher Teil beginnt mit „dass“ und hat sein Verb am Ende?",
  "why": "„dass du recht hast“ ist ein Nebensatz und wird vom Hauptsatz durch Komma getrennt.",
  "optional": [],
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "k2",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Als",
   "es",
   "zu",
   "regnen",
   "begann",
   "liefen",
   "wir",
   "nach",
   "Hause."
  ],
  "required": [
   4
  ],
  "hint": "Finde zuerst, wo der Nebensatz mit „Als“ endet.",
  "why": "Der Nebensatz „Als es zu regnen begann“ endet beim Verb „begann“. Danach beginnt der Hauptsatz.",
  "optional": [],
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "k3",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Die",
   "Aufgabe",
   "die",
   "er",
   "gestellt",
   "hatte",
   "war",
   "schwer."
  ],
  "required": [
   1,
   5
  ],
  "hint": "Der Relativsatz steckt mitten im Hauptsatz. Wo beginnt und wo endet er?",
  "why": "Der Relativsatz „die er gestellt hatte“ unterbricht den Hauptsatz und wird vorn und hinten durch Komma abgetrennt.",
  "transfer": true,
  "optional": [],
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "k4",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas. Es kann auch sein, dass keines nötig ist.",
  "words": [
   "Er",
   "kam",
   "nach",
   "Hause",
   "und",
   "aß",
   "etwas."
  ],
  "required": [],
  "hint": "Gibt es hier überhaupt einen Nebensatz?",
  "why": "Es gibt nur einen Hauptsatz mit zwei Tätigkeiten. „und“ allein verlangt kein Komma.",
  "optional": [],
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "k5",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Sie",
   "freute",
   "sich",
   "weil",
   "die",
   "Prüfung",
   "gut",
   "gelaufen",
   "war."
  ],
  "required": [
   2
  ],
  "hint": "Suche die Konjunktion, die einen Nebensatz einleitet.",
  "why": "„weil die Prüfung gut gelaufen war“ ist ein Nebensatz (Verb am Ende) und wird abgetrennt.",
  "transfer": true,
  "optional": [],
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "k6",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Er",
   "sagte",
   "dass",
   "er",
   "keine",
   "Zeit",
   "habe."
  ],
  "required": [
   1
  ],
  "hint": "Wo beginnt der Nebensatz?",
  "why": "„dass er keine Zeit habe“ ist ein Nebensatz und wird abgetrennt.",
  "optional": [],
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "k7",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Wenn",
   "du",
   "Fragen",
   "hast",
   "melde",
   "dich",
   "bitte."
  ],
  "required": [
   3
  ],
  "hint": "Der Satz beginnt mit einem Nebensatz. Wo endet er?",
  "why": "Der Nebensatz „Wenn du Fragen hast“ steht vorn. Sein Ende (das Verb „hast“) bekommt das Komma.",
  "optional": [],
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "k8",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Der",
   "Mann",
   "der",
   "neben",
   "mir",
   "saß",
   "lächelte."
  ],
  "required": [
   1,
   5
  ],
  "hint": "Das Subjekt „der Mann“ wird durch einen Relativsatz konkretisiert.",
  "why": "Der Relativsatz „der neben mir saß“ steht mitten im Hauptsatz und wird daher beidseitig abgetrennt.",
  "transfer": true,
  "optional": [],
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "k9",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Sie",
   "wusste",
   "nicht",
   "ob",
   "sie",
   "lachen",
   "oder",
   "weinen",
   "sollte."
  ],
  "required": [
   2
  ],
  "hint": "Zwischen „lachen“ und „weinen“ steht ein „oder“. Hilft das bei der Entscheidung?",
  "why": "„ob sie lachen oder weinen sollte“ ist ein Nebensatz. Das „oder“ darin verbindet nur zwei Verben und braucht kein Komma.",
  "optional": [],
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "k10",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Nachdem",
   "wir",
   "gegessen",
   "hatten",
   "gingen",
   "wir",
   "spazieren."
  ],
  "required": [
   3
  ],
  "hint": "Wo steht das gebeugte Verb des Nebensatzes?",
  "why": "Der Nebensatz „Nachdem wir gegessen hatten“ endet mit „hatten“. Dort steht das Komma.",
  "checked": true,
  "optional": [],
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "k11",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Die",
   "Lehrerin",
   "erklärte",
   "den",
   "Schülern",
   "die",
   "sich",
   "nicht",
   "gemeldet",
   "hatten",
   "dass",
   "die",
   "Aufgabe",
   "freiwillig",
   "sei."
  ],
  "required": [
   4,
   9
  ],
  "hint": "Hier gibt es zwei Nebensätze. Der erste steckt im zweiten Teil des Satzes.",
  "why": "Der Relativsatz „die sich nicht gemeldet hatten“ wird vorn abgetrennt. Hinten trennt dasselbe Komma den „dass“-Satz ab.",
  "transfer": true,
  "optional": [],
  "checked": true,
  "kompetenz": "K3",
  "level": 3
 },
 {
  "id": "k12",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Wir",
   "warten",
   "bis",
   "es",
   "dunkel",
   "wird."
  ],
  "required": [
   1
  ],
  "hint": "Welches Wort leitet einen Nebensatz ein?",
  "why": "„bis es dunkel wird“ ist ein Nebensatz mit dem Verb am Ende.",
  "optional": [],
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "k13",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas. Es kann auch sein, dass keines nötig ist.",
  "words": [
   "Ich",
   "glaube",
   "an",
   "dich",
   "und",
   "deine",
   "Ideen."
  ],
  "required": [],
  "hint": "Suche einen Nebensatz: Gibt es ein Verb am Satzende, das zu einer Einleitung gehört?",
  "why": "Es gibt nur einen Hauptsatz. „und“ verbindet zwei Satzteile und verlangt kein Komma.",
  "optional": [],
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "k14",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Ich",
   "frage",
   "mich",
   "ob",
   "das",
   "stimmt."
  ],
  "required": [
   2
  ],
  "hint": "Welches Wort leitet einen Nebensatz ein?",
  "why": "„ob das stimmt“ ist ein Nebensatz (Verb am Ende) und wird abgetrennt.",
  "optional": [],
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "k15",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Sobald",
   "du",
   "fertig",
   "bist",
   "können",
   "wir",
   "gehen."
  ],
  "required": [
   3
  ],
  "hint": "Der Satz beginnt mit einem Nebensatz. Wo endet er?",
  "why": "Der Nebensatz „Sobald du fertig bist“ endet beim Verb „bist“. Dort steht das Komma.",
  "optional": [],
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "k16",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Das",
   "Fahrrad",
   "das",
   "ich",
   "mir",
   "gekauft",
   "habe",
   "ist",
   "schon",
   "kaputt."
  ],
  "required": [
   1,
   6
  ],
  "hint": "Der Relativsatz unterbricht den Hauptsatz.",
  "why": "Der Relativsatz „das ich mir gekauft habe“ steht mitten im Hauptsatz und wird beidseitig abgetrennt.",
  "transfer": true,
  "optional": [],
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "k17",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas. Es kann auch sein, dass keines nötig ist.",
  "words": [
   "Sie",
   "lachte",
   "und",
   "weinte",
   "zugleich."
  ],
  "required": [],
  "hint": "Gibt es einen Nebensatz?",
  "why": "Es gibt nur einen Hauptsatz mit zwei Verben. „und“ allein verlangt kein Komma.",
  "optional": [],
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "k18",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Er",
   "behauptete",
   "dass",
   "er",
   "das",
   "Fenster",
   "nicht",
   "geöffnet",
   "habe",
   "weil",
   "er",
   "gar",
   "nicht",
   "zu",
   "Hause",
   "gewesen",
   "sei."
  ],
  "required": [
   1,
   8
  ],
  "hint": "Hier gibt es zwei Nebensätze, die hintereinander stehen.",
  "why": "Der „dass“-Satz endet bei „habe“, danach beginnt der „weil“-Satz. Beide werden abgetrennt.",
  "transfer": true,
  "optional": [],
  "checked": true,
  "kompetenz": "K3",
  "level": 3
 },
 {
  "id": "k19",
  "topic": "komma",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Obwohl",
   "es",
   "spät",
   "war",
   "gingen",
   "wir",
   "noch",
   "spazieren."
  ],
  "required": [
   3
  ],
  "hint": "Wo steht das gebeugte Verb des Nebensatzes?",
  "why": "Der Nebensatz „Obwohl es spät war“ endet bei „war“. Dort steht das Komma.",
  "optional": [],
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "d1",
  "topic": "dass",
  "type": "choice",
  "q": "Ich glaube, ___ er recht hat.",
  "options": [
   "das",
   "dass"
  ],
  "answer": 1,
  "hint": "Versuche, das Wort durch „welches“ zu ersetzen. Geht das?",
  "why": "„dass“ leitet den Nebensatz „dass er recht hat“ ein und lässt sich nicht durch „welches“ ersetzen.",
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "d2",
  "topic": "dass",
  "type": "choice",
  "q": "Das Buch, ___ ich gelesen habe, war spannend.",
  "options": [
   "das",
   "dass"
  ],
  "answer": 0,
  "hint": "Worauf bezieht sich das Wort? Probiere „welches“.",
  "why": "Das Wort bezieht sich auf „Buch“ und lässt sich durch „welches“ ersetzen. Es ist ein Relativpronomen: „das“.",
  "transfer": true,
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "d3",
  "topic": "dass",
  "type": "choice",
  "q": "Es ist wichtig, ___ du pünktlich kommst.",
  "options": [
   "das",
   "dass"
  ],
  "answer": 1,
  "hint": "Beginnt hier ein Nebensatz mit dem Verb am Ende?",
  "why": "„dass du pünktlich kommst“ ist ein Nebensatz. Das Wort ist eine Konjunktion: „dass“.",
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "d4",
  "topic": "dass",
  "type": "choice",
  "q": "Das Auto, ___ dort parkt, gehört meinem Onkel.",
  "options": [
   "das",
   "dass"
  ],
  "answer": 0,
  "hint": "Auf welches Wort bezieht sich die Lücke? Ersatzprobe: „welches“.",
  "why": "Die Lücke bezieht sich auf „Auto“ und lässt sich durch „welches“ ersetzen: Relativpronomen „das“.",
  "transfer": true,
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "d5",
  "topic": "dass",
  "type": "choice",
  "q": "Sie hofft, ___ die Prüfung gut läuft.",
  "options": [
   "das",
   "dass"
  ],
  "answer": 1,
  "hint": "Ist ein Ersatz durch „welches“ möglich?",
  "why": "Hier wird ein Nebensatz eingeleitet, ein Ersatz durch „welches“ geht nicht: „dass“.",
  "keep": false,
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "d6",
  "topic": "dass",
  "type": "choice",
  "q": "Ich habe ___ Buch noch nicht gelesen.",
  "options": [
   "das",
   "dass"
  ],
  "answer": 0,
  "hint": "Welche Wortart steht direkt vor „Buch“?",
  "why": "„das“ ist hier der Artikel zu „Buch“ und leitet keinen Nebensatz ein.",
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "d7",
  "topic": "dass",
  "type": "choice",
  "q": "Er behauptet, ___ er nichts davon wusste.",
  "options": [
   "das",
   "dass"
  ],
  "answer": 1,
  "hint": "Gehört das Wort zu einem Nebensatz?",
  "why": "„dass er nichts davon wusste“ ist ein Nebensatz: „dass“.",
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "d8",
  "topic": "dass",
  "type": "choice",
  "q": "Das Mädchen, ___ ich gestern traf, heißt Lena.",
  "options": [
   "das",
   "dass"
  ],
  "answer": 0,
  "hint": "Auf welches Wort bezieht sich die Lücke?",
  "why": "Das Wort bezieht sich auf „Mädchen“ (Ersatz: „welches“): Relativpronomen „das“.",
  "transfer": true,
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "d9",
  "topic": "dass",
  "type": "gap",
  "q": "Ich bin sicher, ___ er kommt. (das oder dass)",
  "accepted": [
   "dass"
  ],
  "hint": "Beginnt hier ein Nebensatz?",
  "why": "„dass er kommt“ ist ein Nebensatz, das Wort lässt sich nicht durch „welches“ ersetzen.",
  "transfer": true,
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "d10",
  "topic": "dass",
  "type": "choice",
  "q": "Wir wissen, ___ du uns helfen wirst.",
  "options": [
   "das",
   "dass"
  ],
  "answer": 1,
  "hint": "Beginnt hier ein Nebensatz?",
  "why": "„dass du uns helfen wirst“ ist ein Nebensatz: „dass“.",
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "d11",
  "topic": "dass",
  "type": "choice",
  "q": "Das Haus, ___ am Ende der Straße steht, ist alt.",
  "options": [
   "das",
   "dass"
  ],
  "answer": 0,
  "hint": "Auf welches Wort bezieht sich die Lücke?",
  "why": "Bezug auf „Haus“, Ersatz durch „welches“ möglich: Relativpronomen „das“.",
  "transfer": true,
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "d12",
  "topic": "dass",
  "type": "choice",
  "q": "Er sagte, ___ Wetter sei schön.",
  "options": [
   "das",
   "dass"
  ],
  "answer": 0,
  "hint": "Welches Wort steht direkt hinter der Lücke?",
  "why": "Hinter der Lücke steht „Wetter“. Es ist der Artikel zu „Wetter“: „das“.",
  "transfer": true,
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "d13",
  "topic": "dass",
  "type": "gap",
  "q": "Das Kind, ___ weinte, wurde getröstet. (das oder dass)",
  "accepted": [
   "das"
  ],
  "hint": "Worauf bezieht sich das Wort?",
  "why": "Es bezieht sich auf „Kind“ und lässt sich durch „welches“ ersetzen: „das“.",
  "transfer": true,
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "d14",
  "topic": "dass",
  "type": "choice",
  "q": "Ich ärgere mich darüber, ___ du nicht angerufen hast.",
  "options": [
   "das",
   "dass"
  ],
  "answer": 1,
  "hint": "Welcher Nebensatz folgt nach dem Komma?",
  "why": "„dass du nicht angerufen hast“ ist ein Nebensatz: „dass“.",
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "d15",
  "topic": "dass",
  "type": "choice",
  "q": "Ist ___ wirklich wahr?",
  "options": [
   "das",
   "dass"
  ],
  "answer": 0,
  "hint": "Probiere „dies“ oder „dieses“.",
  "why": "„das“ ist hier ein Pronomen (Ersatz: „dies“). Es wird kein Nebensatz eingeleitet.",
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "g1",
  "topic": "gks",
  "type": "choice",
  "q": "Sie hat beim ___ viel gelernt.",
  "options": [
   "Lesen",
   "lesen"
  ],
  "answer": 0,
  "hint": "Welches Wort steht vor der Lücke?",
  "why": "„beim“ (= bei dem) zeigt, dass das Verb als Nomen gebraucht wird. Nominalisierte Verben schreibt man groß.",
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "g2",
  "topic": "gks",
  "type": "choice",
  "q": "Wir treffen uns heute ___.",
  "options": [
   "Abend",
   "abend"
  ],
  "answer": 0,
  "hint": "Es geht um eine Tageszeit nach „heute“.",
  "why": "Tageszeiten nach heute, gestern, morgen werden großgeschrieben: heute Abend.",
  "transfer": true,
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "g3",
  "topic": "gks",
  "type": "choice",
  "q": "Das ___ fällt mir schwer.",
  "options": [
   "Schreiben",
   "schreiben"
  ],
  "answer": 0,
  "hint": "Welches Wort steht direkt vor der Lücke?",
  "why": "Nach dem Artikel „das“ steht hier ein Nomen, das aus einem Verb entstanden ist: „Schreiben“.",
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "g4",
  "topic": "gks",
  "type": "choice",
  "q": "Ich wünsche dir alles ___.",
  "options": [
   "Gute",
   "gute"
  ],
  "answer": 0,
  "hint": "Nach „alles“ steht ein nominalisiertes Adjektiv.",
  "why": "Nach Mengenwörtern wie „alles“, „etwas“, „nichts“ werden Adjektive großgeschrieben: alles Gute.",
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "g5",
  "topic": "gks",
  "type": "choice",
  "q": "Ich habe nichts ___ gehört.",
  "options": [
   "Neues",
   "neues"
  ],
  "answer": 0,
  "hint": "Welches Wort steht vor der Lücke?",
  "why": "Nach „nichts“ wird das Adjektiv nominalisiert und großgeschrieben: nichts Neues.",
  "transfer": true,
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "g6",
  "topic": "gks",
  "type": "choice",
  "q": "Er kam gestern ___ nach Hause.",
  "options": [
   "Morgen",
   "morgen"
  ],
  "answer": 0,
  "hint": "Es geht um eine Tageszeit nach „gestern“.",
  "why": "Tageszeiten nach gestern werden großgeschrieben: gestern Morgen.",
  "transfer": true,
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "g7",
  "topic": "gks",
  "type": "choice",
  "q": "Herr Meier, haben ___ morgen Zeit?",
  "options": [
   "Sie",
   "sie"
  ],
  "answer": 0,
  "hint": "Wer wird hier angesprochen?",
  "why": "Die höfliche Anrede „Sie“ wird großgeschrieben.",
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "g8",
  "topic": "gks",
  "type": "choice",
  "q": "Zum ___ braucht man Geduld.",
  "options": [
   "Lernen",
   "lernen"
  ],
  "answer": 0,
  "hint": "Wie lautet „zum“ ausgeschrieben?",
  "why": "„zum“ = „zu dem“. Das Verb wird als Nomen gebraucht und großgeschrieben.",
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "g9",
  "topic": "gks",
  "type": "choice",
  "q": "Sie ist im ___ besser als ich.",
  "options": [
   "Rechnen",
   "rechnen"
  ],
  "answer": 0,
  "hint": "Welche Wortgruppe steht vor der Lücke?",
  "why": "„im“ = „in dem“ zeigt, dass das Verb als Nomen verwendet wird: „im Rechnen“.",
  "transfer": true,
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "g10",
  "topic": "gks",
  "type": "gap",
  "q": "Das ___ macht mir Spaß. (lesen) ",
  "accepted": [
   "Lesen"
  ],
  "hint": "Achte auf den Artikel vor der Lücke und auf die Schreibung des Anfangsbuchstabens.",
  "why": "Nach dem Artikel „das“ wird das Verb nominalisiert und großgeschrieben: „Lesen“.",
  "transfer": true,
  "cs": true,
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "g11",
  "topic": "gks",
  "type": "choice",
  "q": "Das ___ der Kinder war laut.",
  "options": [
   "Lachen",
   "lachen"
  ],
  "answer": 0,
  "hint": "Welches Wort steht direkt vor der Lücke?",
  "why": "Nach dem Artikel „das“ wird das Verb als Nomen gebraucht: „Lachen“.",
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "g12",
  "topic": "gks",
  "type": "choice",
  "q": "Es war etwas ___ passiert.",
  "options": [
   "Schlimmes",
   "schlimmes"
  ],
  "answer": 0,
  "hint": "Welches Wort steht vor der Lücke?",
  "why": "Nach „etwas“ wird das Adjektiv nominalisiert und großgeschrieben: etwas Schlimmes.",
  "transfer": true,
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "g13",
  "topic": "gks",
  "type": "choice",
  "q": "Ich komme morgen ___ vorbei.",
  "options": [
   "früh",
   "Früh"
  ],
  "answer": 0,
  "hint": "Ist „früh“ hier eine Tageszeit oder ein Adverb?",
  "why": "In „morgen früh“ ist „früh“ ein Adverb und wird kleingeschrieben.",
  "transfer": true,
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "g14",
  "topic": "gks",
  "type": "choice",
  "q": "Sie spricht fließend ___.",
  "options": [
   "Deutsch",
   "deutsch"
  ],
  "answer": 0,
  "hint": "Frage: Was spricht sie?",
  "why": "Sprachbezeichnungen als Nomen werden großgeschrieben: Sie spricht Deutsch.",
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "g15",
  "topic": "gks",
  "type": "choice",
  "q": "Er hat alles ___ versucht.",
  "options": [
   "Mögliche",
   "mögliche"
  ],
  "answer": 0,
  "hint": "Welches Wort steht vor der Lücke?",
  "why": "Nach „alles“ wird das Adjektiv nominalisiert: alles Mögliche.",
  "transfer": true,
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "g16",
  "topic": "gks",
  "type": "choice",
  "q": "Sie läuft am ___.",
  "options": [
   "schnellsten",
   "Schnellsten"
  ],
  "answer": 0,
  "hint": "Frage: Wie läuft sie?",
  "why": "Superlative mit „am“ antworten auf „Wie?“ und werden kleingeschrieben: am schnellsten.",
  "transfer": true,
  "checked": true,
  "kompetenz": "K3",
  "level": 2
 },
 {
  "id": "g17",
  "topic": "gks",
  "type": "choice",
  "q": "Das ist das ___, was ich je gesehen habe.",
  "options": [
   "Schönste",
   "schönste"
  ],
  "answer": 0,
  "hint": "Welches Wort steht vor der Lücke?",
  "why": "Nach dem Artikel „das“ wird der Superlativ nominalisiert: das Schönste.",
  "checked": true,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "h1",
  "topic": "hns",
  "type": "choice",
  "q": "Welcher Teil ist der Nebensatz? „Wir bleiben zu Hause, weil es regnet.“",
  "options": [
   "Wir bleiben zu Hause",
   "weil es regnet"
  ],
  "answer": 1,
  "hint": "Wo steht das Verb am Ende?",
  "why": "„weil es regnet“ wird durch „weil“ eingeleitet und hat das Verb am Ende. Er kann nicht allein stehen.",
  "kompetenz": "K1",
  "level": 1
 },
 {
  "id": "h2",
  "topic": "hns",
  "type": "choice",
  "q": "Welcher Teil ist der Nebensatz? „Obwohl er müde war, arbeitete er weiter.“",
  "options": [
   "Obwohl er müde war",
   "arbeitete er weiter"
  ],
  "answer": 0,
  "hint": "Achte auf die einleitende Konjunktion.",
  "why": "„Obwohl er müde war“ wird durch „obwohl“ eingeleitet und hat das Verb am Ende. „arbeitete er weiter“ ist der Hauptsatz.",
  "transfer": true,
  "kompetenz": "K1",
  "level": 2
 },
 {
  "id": "h3",
  "topic": "hns",
  "type": "choice",
  "q": "Welcher Teil ist der Nebensatz? „Ich weiß, dass du kommst.“",
  "options": [
   "Ich weiß",
   "dass du kommst"
  ],
  "answer": 1,
  "hint": "Welcher Teil beginnt mit einer Konjunktion?",
  "why": "„dass du kommst“ wird durch „dass“ eingeleitet und hat das Verb am Ende.",
  "kompetenz": "K1",
  "level": 1
 },
 {
  "id": "h4",
  "topic": "hns",
  "type": "choice",
  "q": "Welcher Teil ist der Nebensatz? „Als wir ankamen, war es schon dunkel.“",
  "options": [
   "Als wir ankamen",
   "war es schon dunkel"
  ],
  "answer": 0,
  "hint": "Achte auf das Verb am Satzende.",
  "why": "„Als wir ankamen“ ist der Nebensatz. Das gebeugte Verb „ankamen“ steht am Ende.",
  "kompetenz": "K1",
  "level": 1
 },
 {
  "id": "h5",
  "topic": "hns",
  "type": "choice",
  "q": "Welches Wort leitet den Nebensatz ein? „Sie lernt viel, damit sie die Prüfung besteht.“",
  "options": [
   "viel",
   "damit",
   "sie"
  ],
  "answer": 1,
  "hint": "Nach dem Komma beginnt der Nebensatz.",
  "why": "„damit“ ist die Konjunktion, die den Nebensatz „damit sie die Prüfung besteht“ einleitet.",
  "transfer": false,
  "keep": true,
  "kompetenz": "K1",
  "level": 1
 },
 {
  "id": "h6",
  "topic": "hns",
  "type": "choice",
  "q": "Welcher Satz ist ein Hauptsatz?",
  "options": [
   "Weil es regnet",
   "Es regnet seit Stunden",
   "Dass er kommt"
  ],
  "answer": 1,
  "hint": "Welcher Satz kann allein stehen und hat das Verb an zweiter Stelle?",
  "why": "„Es regnet seit Stunden“ ist vollständig und hat das Verb an zweiter Stelle. Die anderen beiden sind Nebensätze.",
  "kompetenz": "K1",
  "level": 1
 },
 {
  "id": "h7",
  "topic": "hns",
  "type": "choice",
  "q": "Wie viele Nebensätze enthält der Satz? „Ich hoffe, dass du kommst, weil ich dich vermisse.“",
  "options": [
   "1",
   "2",
   "3"
  ],
  "answer": 1,
  "hint": "Suche alle Konjunktionen und prüfe die Verbstellung.",
  "why": "Es sind zwei Nebensätze: „dass du kommst“ und „weil ich dich vermisse“. Jeder hat das Verb am Ende.",
  "transfer": true,
  "keep": true,
  "kompetenz": "K1",
  "level": 2
 },
 {
  "id": "h8",
  "topic": "hns",
  "type": "choice",
  "q": "Welcher Satz enthält einen Relativsatz?",
  "options": [
   "Das Buch, das ich las, war gut.",
   "Ich las, weil es regnete.",
   "Er sagte, dass er kommt."
  ],
  "answer": 0,
  "hint": "Ein Relativsatz bezieht sich auf ein Nomen.",
  "why": "Der Relativsatz „das ich las“ bezieht sich auf „Buch“. Die anderen Sätze enthalten Konjunktionalsätze.",
  "transfer": true,
  "kompetenz": "K1",
  "level": 2
 },
 {
  "id": "h9",
  "topic": "hns",
  "type": "choice",
  "q": "Woran erkennst du „obwohl sie krank war“ als Nebensatz?",
  "options": [
   "Davor steht ein Komma",
   "Das gebeugte Verb steht am Ende",
   "Er ist kürzer als der Hauptsatz"
  ],
  "answer": 1,
  "hint": "Prüfe die Stellung des Verbs.",
  "why": "Entscheidend ist das gebeugte Verb am Ende, zusammen mit der einleitenden Konjunktion. Das Komma ist nur die Folge.",
  "transfer": false,
  "keep": true,
  "kompetenz": "K1",
  "level": 1
 },
 {
  "id": "h10",
  "topic": "hns",
  "type": "choice",
  "q": "Welcher Teil ist der Nebensatz? „Sie ruft an, sobald sie angekommen ist.“",
  "options": [
   "Sie ruft an",
   "sobald sie angekommen ist"
  ],
  "answer": 1,
  "hint": "Achte auf die Einleitung und das Verb am Ende.",
  "why": "„sobald sie angekommen ist“ wird durch „sobald“ eingeleitet, das gebeugte Verb „ist“ steht am Ende.",
  "kompetenz": "K1",
  "level": 1
 },
 {
  "id": "h11",
  "topic": "hns",
  "type": "choice",
  "q": "Welche Wortgruppe ist ein Nebensatz?",
  "options": [
   "Ich komme morgen",
   "Wenn du willst",
   "Wir haben gegessen"
  ],
  "answer": 1,
  "hint": "Welche Wortgruppe beginnt mit einer Konjunktion und endet mit dem Verb?",
  "why": "„Wenn du willst“ wird durch „wenn“ eingeleitet und hat das Verb am Ende. Die anderen sind Hauptsätze.",
  "kompetenz": "K1",
  "level": 1
 },
 {
  "id": "h12",
  "topic": "hns",
  "type": "choice",
  "q": "Wo steht das gebeugte Verb im Nebensatz „weil sie müde ist“?",
  "options": [
   "an zweiter Stelle",
   "am Ende",
   "am Anfang"
  ],
  "answer": 1,
  "hint": "Schau, welches Wort zuletzt steht.",
  "why": "Im Nebensatz steht das gebeugte Verb am Ende.",
  "transfer": true,
  "keep": true,
  "kompetenz": "K1",
  "level": 2
 },
 {
  "id": "h13",
  "topic": "hns",
  "type": "choice",
  "q": "Welcher Satz enthält einen Nebensatz?",
  "options": [
   "Der Zug fährt pünktlich ab.",
   "Er hofft, dass der Zug pünktlich fährt.",
   "Wir fahren heute und morgen."
  ],
  "answer": 1,
  "hint": "Suche eine Konjunktion mit dem Verb am Ende.",
  "why": "„dass der Zug pünktlich fährt“ ist ein Nebensatz. Die anderen Sätze sind einfache Hauptsätze.",
  "kompetenz": "K1",
  "level": 1
 },
 {
  "id": "h14",
  "topic": "hns",
  "type": "choice",
  "q": "Welches Wort leitet einen Nebensatz ein?",
  "options": [
   "und",
   "weil",
   "aber"
  ],
  "answer": 1,
  "hint": "Nach welchem Wort rutscht das Verb ans Satzende?",
  "why": "„weil“ ist eine unterordnende Konjunktion. „und“ und „aber“ verbinden gleichrangige Sätze.",
  "transfer": false,
  "keep": true,
  "kompetenz": "K1",
  "level": 1
 },
 {
  "id": "h15",
  "topic": "hns",
  "type": "choice",
  "q": "Welcher Satz ist richtig gebaut?",
  "options": [
   "Er sagte, dass er kommt morgen.",
   "Er sagte, dass er morgen kommt."
  ],
  "answer": 1,
  "hint": "Wo muss das gebeugte Verb im Nebensatz stehen?",
  "why": "Im Nebensatz steht das gebeugte Verb am Ende: „dass er morgen kommt“.",
  "transfer": true,
  "kompetenz": "K1",
  "level": 2
 },
 {
  "id": "h16",
  "topic": "hns",
  "type": "choice",
  "q": "Der Satz „Das Buch, das du mir geliehen hast, ist spannend.“ enthält einen …",
  "options": [
   "Relativsatz",
   "Konjunktionalsatz",
   "Hauptsatz allein"
  ],
  "answer": 0,
  "hint": "Welches Wort bezieht sich auf „Buch“?",
  "why": "„das du mir geliehen hast“ bezieht sich auf „Buch“. Das ist ein Relativsatz.",
  "transfer": true,
  "keep": true,
  "kompetenz": "K1",
  "level": 2
 },
 {
  "id": "s1",
  "topic": "kongr",
  "type": "mark",
  "q": "Markiere das Subjekt und das Prädikat.",
  "words": [
   "Der",
   "Hund",
   "bellt",
   "laut."
  ],
  "sub": [
   1
  ],
  "subOpt": [
   0
  ],
  "pred": [
   2
  ],
  "hint": "Frage: Wer oder was bellt? Das Prädikat sagt, was getan wird.",
  "why": "„Der Hund“ ist das Subjekt (Wer bellt?), „bellt“ ist das Prädikat.",
  "kompetenz": "K1",
  "level": 1
 },
 {
  "id": "s2",
  "topic": "kongr",
  "type": "mark",
  "q": "Markiere das Subjekt und das Prädikat.",
  "words": [
   "Die",
   "Schülerin",
   "liest",
   "ein",
   "Buch."
  ],
  "sub": [
   1
  ],
  "subOpt": [
   0
  ],
  "pred": [
   2
  ],
  "hint": "Frage: Wer liest? „ein Buch“ ist die Antwort auf „Was?“, nicht auf „Wer?“.",
  "why": "Wer liest? „Die Schülerin“ (Subjekt). „ein Buch“ ist das Objekt und gehört weder zum Subjekt noch zum Prädikat.",
  "kompetenz": "K1",
  "level": 1
 },
 {
  "id": "s3",
  "topic": "kongr",
  "type": "mark",
  "q": "Markiere das Subjekt und das Prädikat.",
  "words": [
   "Gestern",
   "hat",
   "meine",
   "Schwester",
   "einen",
   "Kuchen",
   "gebacken."
  ],
  "sub": [
   3
  ],
  "subOpt": [
   2
  ],
  "pred": [
   1,
   6
  ],
  "hint": "Das Prädikat hat hier zwei Teile. Das Subjekt steht nicht am Satzanfang.",
  "why": "Subjekt: „meine Schwester“ (Wer hat gebacken?). Prädikat: „hat … gebacken“, es besteht aus zwei Teilen.",
  "kompetenz": "K1",
  "level": 3
 },
 {
  "id": "s4",
  "topic": "kongr",
  "type": "mark",
  "q": "Markiere das Subjekt und das Prädikat.",
  "words": [
   "Die",
   "Eltern",
   "des",
   "Schülers",
   "sind",
   "gestern",
   "zum",
   "Elternabend",
   "gekommen."
  ],
  "sub": [
   1
  ],
  "subOpt": [
   0,
   2,
   3
  ],
  "pred": [
   4,
   8
  ],
  "hint": "Wer oder was ist gekommen? „des Schülers“ gehört zur Subjektgruppe, ist aber nicht ihr Kern.",
  "why": "Subjekt: „die Eltern des Schülers“. Prädikat: „sind … gekommen“ (Perfekt, zweiteilig).",
  "transfer": true,
  "kompetenz": "K1",
  "level": 2
 },
 {
  "id": "s5",
  "topic": "kongr",
  "type": "mark",
  "q": "Markiere das Subjekt und das Prädikat.",
  "words": [
   "Der",
   "Lehrer",
   "räumt",
   "nach",
   "dem",
   "Unterricht",
   "die",
   "Bücher",
   "auf."
  ],
  "sub": [
   1
  ],
  "subOpt": [
   0
  ],
  "pred": [
   2,
   8
  ],
  "hint": "Das Verb „aufräumen“ ist trennbar.",
  "why": "Prädikat: „räumt … auf“ (trennbares Verb, beide Teile gehören zusammen). Subjekt: „der Lehrer“.",
  "kompetenz": "K1",
  "level": 2
 },
 {
  "id": "s6",
  "topic": "kongr",
  "type": "mark",
  "q": "Markiere das Subjekt und das Prädikat.",
  "words": [
   "In",
   "der",
   "Bibliothek",
   "stehen",
   "viele",
   "alte",
   "Bücher."
  ],
  "sub": [
   6
  ],
  "subOpt": [
   4,
   5
  ],
  "pred": [
   3
  ],
  "hint": "Das Subjekt steht hier hinter dem Prädikat. Frage: Wer oder was steht dort?",
  "why": "Subjekt: „viele alte Bücher“. „In der Bibliothek“ gibt nur den Ort an. Prädikat: „stehen“.",
  "transfer": true,
  "kompetenz": "K1",
  "level": 2
 },
 {
  "id": "s7",
  "topic": "kongr",
  "type": "mark",
  "q": "Markiere Subjekt und Prädikat des Hauptsatzes.",
  "words": [
   "Die",
   "Kinder,",
   "die",
   "im",
   "Garten",
   "spielen,",
   "lachen",
   "laut."
  ],
  "sub": [
   1
  ],
  "subOpt": [
   0
  ],
  "pred": [
   6
  ],
  "hint": "Der Relativsatz hat sein eigenes Prädikat. Gesucht ist das Prädikat des Hauptsatzes.",
  "why": "Subjekt des Hauptsatzes: „die Kinder“ (mit Relativsatz). Prädikat des Hauptsatzes: „lachen“. „spielen“ gehört zum Relativsatz.",
  "transfer": true,
  "kompetenz": "K1",
  "level": 2
 },
 {
  "id": "s8",
  "topic": "kongr",
  "type": "mark",
  "q": "Markiere das Subjekt und das Prädikat.",
  "words": [
   "Du",
   "musst",
   "morgen",
   "früh",
   "aufstehen."
  ],
  "sub": [
   0
  ],
  "subOpt": [],
  "pred": [
   1,
   4
  ],
  "hint": "Das Prädikat besteht aus Modalverb und Infinitiv.",
  "why": "Subjekt: „du“. Prädikat: „musst … aufstehen“ (Modalverb plus Infinitiv).",
  "kompetenz": "K1",
  "level": 2
 },
 {
  "id": "s9",
  "topic": "kongr",
  "type": "mark",
  "q": "Markiere das Subjekt und das Prädikat.",
  "words": [
   "Der",
   "Brief",
   "wurde",
   "gestern",
   "von",
   "der",
   "Sekretärin",
   "geschrieben."
  ],
  "sub": [
   1
  ],
  "subOpt": [
   0
  ],
  "pred": [
   2,
   7
  ],
  "hint": "Das ist ein Passivsatz. Wer oder was wurde geschrieben?",
  "why": "Subjekt: „der Brief“ (Wer oder was wurde geschrieben?). „von der Sekretärin“ ist kein Subjekt. Prädikat: „wurde … geschrieben“.",
  "transfer": true,
  "kompetenz": "K1",
  "level": 2
 },
 {
  "id": "s10",
  "topic": "kongr",
  "type": "mark",
  "q": "Markiere das Subjekt und das Prädikat.",
  "words": [
   "Meine",
   "Freundin",
   "und",
   "ich",
   "haben",
   "uns",
   "lange",
   "nicht",
   "gesehen."
  ],
  "sub": [
   1,
   3
  ],
  "subOpt": [
   0,
   2
  ],
  "pred": [
   4,
   8
  ],
  "hint": "Das Subjekt besteht aus zwei Teilen. Ist „uns“ ein Teil davon?",
  "why": "Subjekt: „meine Freundin und ich“ (entspricht „wir“). „uns“ ist ein Reflexivpronomen und gehört nicht zum Subjekt. Prädikat: „haben … gesehen“.",
  "kompetenz": "K1",
  "level": 2
 },
 {
  "id": "s11",
  "topic": "kongr",
  "type": "mark",
  "q": "Markiere das Subjekt und das Prädikat.",
  "words": [
   "Heute",
   "Abend",
   "läuft",
   "im",
   "Fernsehen",
   "ein",
   "spannender",
   "Film."
  ],
  "sub": [
   7
  ],
  "subOpt": [
   5,
   6
  ],
  "pred": [
   2
  ],
  "hint": "Wer oder was läuft? Die Zeit- und Ortsangaben sind nicht das Subjekt.",
  "why": "Subjekt: „ein spannender Film“. „Heute Abend“ und „im Fernsehen“ sind Angaben. Prädikat: „läuft“.",
  "transfer": true,
  "kompetenz": "K1",
  "level": 2
 },
 {
  "id": "s12",
  "topic": "kongr",
  "type": "mark",
  "q": "Markiere Subjekt und Prädikat des Hauptsatzes.",
  "words": [
   "Weil",
   "es",
   "regnet,",
   "bleiben",
   "wir",
   "zu",
   "Hause."
  ],
  "sub": [
   4
  ],
  "subOpt": [],
  "pred": [
   3
  ],
  "hint": "Der Nebensatz hat ein eigenes Subjekt und Prädikat. Gesucht ist der Hauptsatz.",
  "why": "Hauptsatz: „bleiben wir zu Hause“. Subjekt: „wir“, Prädikat: „bleiben“. „es regnet“ gehört zum Nebensatz.",
  "transfer": true,
  "kompetenz": "K1",
  "level": 2
 },
 {
  "id": "s13",
  "topic": "kongr",
  "type": "mark",
  "q": "Markiere das Subjekt und das Prädikat.",
  "words": [
   "Auf",
   "dem",
   "Schulhof",
   "spielt",
   "eine",
   "Gruppe",
   "von",
   "Kindern",
   "Fußball."
  ],
  "sub": [
   5
  ],
  "subOpt": [
   4,
   6,
   7
  ],
  "pred": [
   3
  ],
  "hint": "Frage: Wer oder was spielt? Prüfe, ob „Kindern“ im Nominativ steht.",
  "why": "Subjekt: „eine Gruppe von Kindern“ (Kern: „Gruppe“, Singular). „Kindern“ gehört zu einer Ergänzung. Prädikat: „spielt“.",
  "transfer": true,
  "kompetenz": "K1",
  "level": 2
 },
 {
  "id": "s14",
  "topic": "kongr",
  "type": "pick",
  "q": "In diesem Satz passt eine Verbform nicht zum Subjekt. Tippe sie an.",
  "words": [
   "Die",
   "Zahl",
   "der",
   "Teilnehmer",
   "sind",
   "in",
   "diesem",
   "Jahr",
   "gestiegen."
  ],
  "wrong": 4,
  "fix": "ist",
  "hint": "Finde das Subjekt: Worauf bezieht sich „gestiegen“?",
  "why": "Das Subjekt ist „die Zahl“ (Singular), also „ist“. „der Teilnehmer“ ist nur eine Ergänzung.",
  "kompetenz": "K4",
  "level": 2
 },
 {
  "id": "s15",
  "topic": "kongr",
  "type": "pick",
  "q": "In diesem Satz passt eine Verbform nicht zum Subjekt. Tippe sie an.",
  "words": [
   "Die",
   "Eltern",
   "des",
   "Schülers",
   "ist",
   "gestern",
   "zum",
   "Elternabend",
   "gekommen."
  ],
  "wrong": 4,
  "fix": "sind",
  "hint": "Welches Wort ist der Kern des Subjekts?",
  "why": "Das Subjekt ist „die Eltern“ (Plural). „des Schülers“ ändert das Prädikat nicht: „sind“.",
  "transfer": true,
  "kompetenz": "K4",
  "level": 2
 },
 {
  "id": "s16",
  "topic": "kongr",
  "type": "pick",
  "q": "In diesem Satz passt eine Verbform nicht zum Subjekt. Tippe sie an.",
  "words": [
   "Meine",
   "Freundin",
   "und",
   "ich",
   "geht",
   "morgen",
   "ins",
   "Kino."
  ],
  "wrong": 4,
  "fix": "gehen",
  "hint": "Durch welches Pronomen lässt sich das Subjekt ersetzen?",
  "why": "„Meine Freundin und ich“ entspricht „wir“: „gehen“.",
  "kompetenz": "K4",
  "level": 2
 },
 {
  "id": "s17",
  "topic": "kongr",
  "type": "pick",
  "q": "In diesem Satz passt eine Verbform nicht zum Subjekt. Tippe sie an.",
  "words": [
   "Du",
   "und",
   "deine",
   "Schwester",
   "sind",
   "herzlich",
   "eingeladen."
  ],
  "wrong": 4,
  "fix": "seid",
  "hint": "Durch welches Pronomen lässt sich das Subjekt ersetzen?",
  "why": "„Du und deine Schwester“ entspricht „ihr“: „seid“.",
  "kompetenz": "K4",
  "level": 2
 },
 {
  "id": "s18",
  "topic": "kongr",
  "type": "pick",
  "q": "In diesem Satz passt eine Verbform nicht zum Subjekt. Tippe sie an.",
  "words": [
   "In",
   "der",
   "Bibliothek",
   "steht",
   "viele",
   "alte",
   "Bücher."
  ],
  "wrong": 3,
  "fix": "stehen",
  "hint": "Das Subjekt steht hinter dem Prädikat. Frage: Was steht dort?",
  "why": "Das Subjekt ist „viele alte Bücher“ (Plural): „stehen“.",
  "kompetenz": "K4",
  "level": 2
 },
 {
  "id": "s19",
  "topic": "kongr",
  "type": "pick",
  "q": "In diesem Satz passt eine Verbform nicht zum Subjekt. Tippe sie an.",
  "words": [
   "Einer",
   "der",
   "besten",
   "Schüler",
   "der",
   "Klasse",
   "sind",
   "krank."
  ],
  "wrong": 6,
  "fix": "ist",
  "hint": "Streiche die Ergänzung „der besten Schüler der Klasse“.",
  "why": "Das Subjekt ist „einer“ (Singular): „ist“.",
  "transfer": true,
  "kompetenz": "K4",
  "level": 2
 },
 {
  "id": "s20",
  "topic": "kongr",
  "type": "pick",
  "q": "In diesem Satz passt eine Verbform nicht zum Subjekt. Tippe sie an.",
  "words": [
   "Die",
   "meisten",
   "der",
   "Schüler",
   "war",
   "pünktlich",
   "da."
  ],
  "wrong": 4,
  "fix": "waren",
  "hint": "Ist „die meisten“ Singular oder Plural?",
  "why": "„die meisten“ ist Plural: „waren“.",
  "transfer": true,
  "kompetenz": "K4",
  "level": 2
 },
 {
  "id": "s21",
  "topic": "kongr",
  "type": "pick",
  "q": "In diesem Satz passt eine Verbform nicht zum Subjekt. Tippe sie an.",
  "words": [
   "Jeder",
   "der",
   "Teilnehmer",
   "bekommen",
   "eine",
   "Urkunde."
  ],
  "wrong": 3,
  "fix": "bekommt",
  "hint": "Frage: Wer bekommt etwas? Streiche „der Teilnehmer“.",
  "why": "Das Subjekt ist „jeder“ (Singular): „bekommt“.",
  "kompetenz": "K4",
  "level": 1
 },
 {
  "id": "k20",
  "topic": "komma",
  "type": "choice",
  "q": "",
  "hint": "",
  "why": "",
  "transfer": false,
  "checked": false,
  "options": [
   "",
   ""
  ],
  "answer": 0,
  "keep": false,
  "kompetenz": "K3",
  "level": 1
 },
 {
  "id": "l1",
  "topic": "komma2",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Wir",
   "kauften",
   "Äpfel",
   "Birnen",
   "Bananen",
   "und",
   "Orangen"
  ],
  "required": [
   2,
   3
  ],
  "optional": [],
  "level": 1,
  "hint": "Welche Wörter werden einzeln aufgezählt? Vor welchem Wort steht ein „und“?",
  "why": "Aufzählungen werden durch Komma getrennt. Vor „und“ steht kein Komma.",
  "kompetenz": "K3"
 },
 {
  "id": "l2",
  "topic": "komma2",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Sie",
   "ist",
   "freundlich",
   "hilfsbereit",
   "und",
   "klug"
  ],
  "required": [
   2
  ],
  "optional": [],
  "level": 1,
  "hint": "Zwischen welchen Eigenschaften steht kein „und“?",
  "why": "Die ersten beiden Eigenschaften werden durch Komma getrennt, vor „und“ steht keins.",
  "kompetenz": "K3"
 },
 {
  "id": "l3",
  "topic": "komma2",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Er",
   "kam",
   "müde",
   "aber",
   "glücklich",
   "nach",
   "Hause"
  ],
  "required": [
   2
  ],
  "optional": [],
  "level": 1,
  "hint": "Welches Wort drückt einen Gegensatz aus?",
  "why": "Vor Gegensatzwörtern wie „aber“, „sondern“, „doch“ steht ein Komma.",
  "kompetenz": "K3"
 },
 {
  "id": "l6",
  "topic": "komma2",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Er",
   "kaufte",
   "nicht",
   "Brot",
   "sondern",
   "Brötchen"
  ],
  "required": [
   3
  ],
  "optional": [],
  "level": 1,
  "hint": "Welches Wort drückt einen Gegensatz aus?",
  "why": "Vor „sondern“ steht ein Komma.",
  "kompetenz": "K3"
 },
 {
  "id": "l8",
  "topic": "komma2",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Er",
   "ging",
   "ohne",
   "ein",
   "Wort",
   "zu",
   "sagen"
  ],
  "required": [
   1
  ],
  "optional": [],
  "level": 1,
  "hint": "Welche Infinitivgruppe beginnt mit „ohne“?",
  "why": "Infinitivgruppen mit „ohne … zu“ werden durch Komma abgetrennt.",
  "kompetenz": "K3"
 },
 {
  "id": "l9",
  "topic": "komma2",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Sie",
   "lernt",
   "viel",
   "um",
   "die",
   "Prüfung",
   "zu",
   "bestehen"
  ],
  "required": [
   2
  ],
  "optional": [],
  "level": 1,
  "hint": "Wie beginnt die Infinitivgruppe?",
  "why": "Infinitivgruppen mit „um … zu“ werden durch Komma abgetrennt.",
  "kompetenz": "K3"
 },
 {
  "id": "l14",
  "topic": "komma2",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Berlin",
   "die",
   "Hauptstadt",
   "Deutschlands",
   "ist",
   "groß"
  ],
  "required": [
   0,
   3
  ],
  "optional": [],
  "level": 1,
  "hint": "Was erklärt das Wort „Berlin“ näher? Wo beginnt und endet dieser Zusatz?",
  "why": "Der Zusatz „die Hauptstadt Deutschlands“ steht mitten im Satz und wird auf beiden Seiten durch Komma abgetrennt.",
  "kompetenz": "K3"
 },
 {
  "id": "l4",
  "topic": "komma2",
  "type": "commas",
  "q": "Setze die fehlenden Kommas. Es kann auch sein, dass keines nötig ist.",
  "words": [
   "Weder",
   "der",
   "Lehrer",
   "noch",
   "die",
   "Schüler",
   "wussten",
   "die",
   "Antwort"
  ],
  "required": [],
  "optional": [],
  "level": 2,
  "hint": "Verbindet „weder … noch“ hier Sätze oder Satzteile?",
  "why": "Bei „weder … noch“ steht kein Komma, weil nur Satzteile verbunden werden.",
  "kompetenz": "K3"
 },
 {
  "id": "l5",
  "topic": "komma2",
  "type": "commas",
  "q": "Setze die fehlenden Kommas. Es kann auch sein, dass keines nötig ist.",
  "words": [
   "Sowohl",
   "Anna",
   "als",
   "auch",
   "Ben",
   "kommen",
   "morgen"
  ],
  "required": [],
  "optional": [],
  "level": 2,
  "hint": "Wie wird „sowohl … als auch“ behandelt?",
  "why": "Bei „sowohl … als auch“ steht kein Komma.",
  "kompetenz": "K3"
 },
 {
  "id": "l7",
  "topic": "komma2",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Sie",
   "hatte",
   "den",
   "Wunsch",
   "ins",
   "Ausland",
   "zu",
   "gehen"
  ],
  "required": [
   3
  ],
  "optional": [],
  "level": 2,
  "hint": "Von welchem Wort hängt die Infinitivgruppe ab?",
  "why": "Hängt eine Infinitivgruppe von einem Nomen ab („den Wunsch“), muss ein Komma stehen.",
  "kompetenz": "K3"
 },
 {
  "id": "l10",
  "topic": "komma2",
  "type": "commas",
  "q": "Setze die fehlenden Kommas. Es kann auch sein, dass keines nötig ist.",
  "words": [
   "Er",
   "versuchte",
   "das",
   "Fenster",
   "zu",
   "öffnen"
  ],
  "required": [],
  "optional": [
   1
  ],
  "level": 2,
  "hint": "Gibt es ein Wort, das die Infinitivgruppe ankündigt oder einleitet?",
  "why": "Bei einer einfachen Infinitivgruppe ohne einleitendes Wort ist das Komma freigestellt. Mit Komma ist die Satzstruktur klarer.",
  "kompetenz": "K3"
 },
 {
  "id": "l11",
  "topic": "komma2",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Sie",
   "dachte",
   "daran",
   "ihn",
   "anzurufen"
  ],
  "required": [
   2
  ],
  "optional": [],
  "level": 2,
  "hint": "Welches Wort kündigt die Infinitivgruppe an?",
  "why": "„daran“ kündigt die Infinitivgruppe an. In diesem Fall muss ein Komma stehen.",
  "transfer": true,
  "kompetenz": "K3"
 },
 {
  "id": "l13",
  "topic": "komma2",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Frau",
   "Brandt",
   "die",
   "Leiterin",
   "der",
   "Gruppe",
   "hielt",
   "den",
   "Vortrag"
  ],
  "required": [
   1,
   5
  ],
  "optional": [],
  "level": 2,
  "hint": "Welche Angabe erklärt „Frau Brandt“ näher?",
  "why": "Der Zusatz „die Leiterin der Gruppe“ steht mitten im Satz und wird beidseitig abgetrennt.",
  "kompetenz": "K3"
 },
 {
  "id": "l15",
  "topic": "komma2",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Kommst",
   "du",
   "morgen",
   "Lena",
   "mit",
   "ins",
   "Kino?"
  ],
  "required": [
   2,
   3
  ],
  "optional": [],
  "level": 2,
  "hint": "Welches Wort ist eine Anrede?",
  "why": "Die Anrede „Lena“ steht mitten im Satz und wird auf beiden Seiten durch Komma abgetrennt.",
  "kompetenz": "K3"
 },
 {
  "id": "l17",
  "topic": "komma2",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Er",
   "kaufte",
   "Brot",
   "Käse",
   "und",
   "Wurst",
   "weil",
   "er",
   "Besuch",
   "erwartete"
  ],
  "required": [
   2,
   5
  ],
  "optional": [],
  "level": 2,
  "hint": "Es gibt eine Aufzählung und einen Nebensatz. Wo endet die Aufzählung?",
  "why": "Die Aufzählung wird durch Komma getrennt (nicht vor „und“). Der „weil“-Satz wird durch Komma abgetrennt.",
  "transfer": true,
  "kompetenz": "K3"
 },
 {
  "id": "l16",
  "topic": "komma2",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Meine",
   "Schwester",
   "die",
   "in",
   "Köln",
   "wohnt",
   "wollte",
   "ohne",
   "ihn",
   "zu",
   "fragen",
   "ihr",
   "Zimmer",
   "streichen"
  ],
  "required": [
   1,
   5,
   6,
   10
  ],
  "optional": [],
  "level": 3,
  "hint": "Es gibt einen Relativsatz und eine eingeschobene Infinitivgruppe mit „ohne“. Beide stehen mitten im Satz.",
  "why": "Der Relativsatz „die in Köln wohnt“ wird beidseitig abgetrennt, ebenso die eingeschobene Infinitivgruppe „ohne ihn zu fragen“.",
  "transfer": true,
  "kompetenz": "K3"
 },
 {
  "id": "l18",
  "topic": "komma2",
  "type": "commas",
  "q": "Setze die fehlenden Kommas.",
  "words": [
   "Der",
   "Mann",
   "der",
   "uns",
   "gestern",
   "besuchte",
   "hatte",
   "den",
   "Plan",
   "morgen",
   "wiederzukommen"
  ],
  "required": [
   1,
   5,
   8
  ],
  "optional": [],
  "level": 3,
  "hint": "Ein Relativsatz steckt im Hauptsatz, und am Ende hängt eine Infinitivgruppe an einem Nomen.",
  "why": "Der Relativsatz wird beidseitig abgetrennt. Die Infinitivgruppe hängt von „den Plan“ ab und braucht deshalb ein Komma.",
  "transfer": true,
  "kompetenz": "K3"
 },
 {
  "id": "w1",
  "topic": "gleich",
  "type": "choice",
  "q": "Ihr ___ heute zu spät.",
  "options": [
   "seit",
   "seid"
  ],
  "answer": 1,
  "hint": "Probiere „wart“: Passt „ihr wart“?",
  "why": "„seid“ ist eine Form von „sein“ (ihr seid).",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "w2",
  "topic": "gleich",
  "type": "choice",
  "q": "Ich wohne ___ drei Jahren hier.",
  "options": [
   "seit",
   "seid"
  ],
  "answer": 0,
  "hint": "Geht es um einen Zeitraum, der in der Vergangenheit beginnt?",
  "why": "„seit“ gibt den Beginn eines Zeitraums an (seit drei Jahren).",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "w3",
  "topic": "gleich",
  "type": "choice",
  "q": "___ ihr schon lange hier?",
  "options": [
   "Seit",
   "Seid"
  ],
  "answer": 1,
  "hint": "Probiere „Wart ihr schon lange hier?“",
  "why": "Die Frage gehört zu „ihr sein“: „Seid ihr schon lange hier?“",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "w4",
  "topic": "gleich",
  "type": "choice",
  "q": "Er kam nach der Pause ___ in die Klasse.",
  "options": [
   "wieder",
   "wider"
  ],
  "answer": 0,
  "hint": "Probiere „zurück“ oder „erneut“.",
  "why": "„wieder“ bedeutet hier „zurück, erneut“.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "w5",
  "topic": "gleich",
  "type": "choice",
  "q": "Das geschah ___ Erwarten.",
  "options": [
   "wieder",
   "wider"
  ],
  "answer": 1,
  "hint": "Probiere „gegen“.",
  "why": "„wider Erwarten“ bedeutet „gegen die Erwartung“. „wider“ heißt „gegen“.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "w12",
  "topic": "gleich",
  "type": "pick",
  "q": "In diesem Satz ist ein Wort falsch geschrieben. Tippe es an.",
  "words": [
   "Ich",
   "habe",
   "ihn",
   "seid",
   "Montag",
   "nicht",
   "gesehen."
  ],
  "wrong": 3,
  "fix": "seit",
  "hint": "Gibt das Wort den Beginn eines Zeitraums an?",
  "why": "„seit Montag“ gibt den Beginn eines Zeitraums an.",
  "level": 1,
  "kompetenz": "K4"
 },
 {
  "id": "w6",
  "topic": "gleich",
  "type": "choice",
  "q": "Er tat es ___ seinen Willen.",
  "options": [
   "wieder",
   "wider"
  ],
  "answer": 1,
  "hint": "Probiere „gegen“.",
  "why": "„wider seinen Willen“ bedeutet „gegen seinen Willen“.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "w7",
  "topic": "gleich",
  "type": "choice",
  "q": "___ er krank ist, fehlt er oft.",
  "options": [
   "Seit",
   "Seid"
  ],
  "answer": 0,
  "hint": "Gibt das Wort einen Zeitpunkt an, oder ist es eine Form von „sein“?",
  "why": "Hier leitet „seit“ einen Nebensatz mit Zeitangabe ein: „Seit er krank ist“.",
  "transfer": true,
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "w9",
  "topic": "gleich",
  "type": "gap",
  "q": "Wir sehen uns bald ___. (wieder oder wider)",
  "accepted": [
   "wieder"
  ],
  "hint": "Probiere „erneut“.",
  "why": "„wieder“ bedeutet hier „erneut“.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "w10",
  "topic": "gleich",
  "type": "pick",
  "q": "In diesem Satz ist ein Wort falsch geschrieben. Tippe es an.",
  "words": [
   "Seit",
   "ihr",
   "heute",
   "Abend",
   "zu",
   "Hause?"
  ],
  "wrong": 0,
  "fix": "Seid",
  "hint": "Probiere „Wart ihr heute Abend zu Hause?“",
  "why": "Das Wort gehört zum Verb „sein“ (ihr seid), nicht zu einer Zeitangabe.",
  "level": 2,
  "kompetenz": "K4"
 },
 {
  "id": "w11",
  "topic": "gleich",
  "type": "pick",
  "q": "In diesem Satz ist ein Wort falsch geschrieben. Tippe es an.",
  "words": [
   "Der",
   "Zeuge",
   "sagte",
   "wieder",
   "seinen",
   "Willen",
   "aus."
  ],
  "wrong": 3,
  "fix": "wider",
  "hint": "Probiere „gegen“.",
  "why": "„wider seinen Willen“ bedeutet „gegen seinen Willen“.",
  "transfer": true,
  "level": 2,
  "kompetenz": "K4"
 },
 {
  "id": "w13",
  "topic": "gleich",
  "type": "pick",
  "q": "In diesem Satz ist ein Wort falsch geschrieben. Tippe es an.",
  "words": [
   "Er",
   "hatte",
   "seit",
   "Wochen",
   "nichts",
   "von",
   "ihr",
   "gehört",
   "und",
   "freute",
   "sich,",
   "sie",
   "wider",
   "zu",
   "sehen."
  ],
  "wrong": 12,
  "fix": "wieder",
  "hint": "Es kommen zwei ähnliche Wörter vor. Eines ist richtig geschrieben. Welches ist falsch?",
  "why": "„seit Wochen“ ist richtig. „wieder“ (= erneut) wird mit ie geschrieben.",
  "transfer": true,
  "level": 3,
  "kompetenz": "K4"
 },
 {
  "id": "w15",
  "topic": "gleich",
  "type": "gap",
  "q": "Seit wann ___ ihr wieder in der Stadt? (seit oder seid)",
  "accepted": [
   "seid"
  ],
  "hint": "Das erste Wort der Frage steht schon da. Was fehlt in der Lücke? Probiere „wart“.",
  "why": "Die Lücke gehört zu „ihr“ und ist eine Form von „sein“: „Seit wann seid ihr wieder in der Stadt?“",
  "transfer": true,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "g18",
  "topic": "gks",
  "type": "choice",
  "q": "Liebe Frau Meyer, ich danke ___ für Ihre Hilfe.",
  "options": [
   "Ihnen",
   "ihnen"
  ],
  "answer": 0,
  "hint": "Wen spricht der Satz an?",
  "why": "Die höfliche Anrede wird großgeschrieben: „Ihnen“.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "g19",
  "topic": "gks",
  "type": "choice",
  "q": "Haben ___ Ihren Ausweis dabei, Herr Kaya?",
  "options": [
   "Sie",
   "sie"
  ],
  "answer": 0,
  "hint": "Wer wird angesprochen?",
  "why": "Die höfliche Anrede „Sie“ wird großgeschrieben.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "g20",
  "topic": "gks",
  "type": "choice",
  "q": "Die Verkäuferin fragte den Kunden: „Kann ich ___ helfen?“",
  "options": [
   "Ihnen",
   "ihnen"
  ],
  "answer": 0,
  "hint": "Wer wird hier höflich angesprochen?",
  "why": "Der Kunde wird höflich angesprochen. Die Anredeform „Ihnen“ wird großgeschrieben.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "g21",
  "topic": "gks",
  "type": "choice",
  "q": "Die Gäste kamen früh, und der Gastgeber begrüßte ___ herzlich.",
  "options": [
   "sie",
   "Sie"
  ],
  "answer": 0,
  "hint": "Wird jemand direkt angesprochen, oder wird über andere gesprochen?",
  "why": "Hier wird über die Gäste gesprochen, nicht mit ihnen. „sie“ (3. Person Plural) wird kleingeschrieben.",
  "transfer": true,
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "g22",
  "topic": "gks",
  "type": "choice",
  "q": "In der E-Mail stand: „Wir bitten ___, Ihre Unterlagen bis Freitag einzureichen.“",
  "options": [
   "Sie",
   "sie"
  ],
  "answer": 0,
  "hint": "Wer wird gebeten?",
  "why": "Der Empfänger wird höflich angesprochen. Die Anrede „Sie“ wird großgeschrieben.",
  "transfer": true,
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "r1",
  "topic": "komma",
  "type": "choice",
  "q": "Warum steht in „Ich weiß, dass du recht hast.“ ein Komma vor „dass“?",
  "options": [
   "Weil „dass“ einen Nebensatz einleitet, der vom Hauptsatz abgetrennt wird",
   "Weil nach „weiß“ immer ein Komma steht",
   "Weil man vor jedem „dass“ am Satzanfang ein Komma setzt",
   "Weil der Satz sonst zu lang wäre"
  ],
  "answer": 0,
  "hint": "Welche Art von Satz beginnt mit „dass“?",
  "why": "Ein „dass“-Satz ist ein Nebensatz. Nebensätze werden vom Hauptsatz durch Komma getrennt.",
  "kompetenz": "K2",
  "level": 1
 },
 {
  "id": "r2",
  "topic": "komma",
  "type": "choice",
  "q": "Warum stehen in „Der Hund, der bellt, ist laut.“ zwei Kommas?",
  "options": [
   "Der Relativsatz steht mitten im Hauptsatz und wird auf beiden Seiten abgetrennt",
   "Weil „der“ immer ein Komma verlangt",
   "Weil Subjekt und Prädikat getrennt werden müssen",
   "Weil Adjektive abgetrennt werden"
  ],
  "answer": 0,
  "hint": "Was ist „der bellt“ für ein Satzteil?",
  "why": "„der bellt“ ist ein Relativsatz. Steht er mitten im Hauptsatz, wird er vorn und hinten abgetrennt.",
  "kompetenz": "K2",
  "level": 2
 },
 {
  "id": "r3",
  "topic": "dass",
  "type": "choice",
  "q": "Woran erkennst du, dass in „Ich hoffe, ___ du kommst.“ „dass“ richtig ist?",
  "options": [
   "Hier beginnt ein Nebensatz, und „welches“ lässt sich nicht einsetzen",
   "Das Wort steht nach einem Komma",
   "Das Wort ist kurz",
   "Der Satz ist eine Frage"
  ],
  "answer": 0,
  "hint": "Probiere „welches“. Passt es?",
  "why": "„dass“ leitet einen Nebensatz ein. Ein Ersatz durch „welches“ ist nicht möglich.",
  "kompetenz": "K2",
  "level": 1
 },
 {
  "id": "r4",
  "topic": "dass",
  "type": "choice",
  "q": "Warum schreibt man in „Das Auto, das dort parkt, ist rot.“ das zweite „das“ mit einem s?",
  "options": [
   "Es ist ein Relativpronomen und lässt sich durch „welches“ ersetzen",
   "Es leitet einen Nebensatz mit einer Konjunktion ein",
   "Es steht nach einem Komma",
   "Es ist ein Verb"
  ],
  "answer": 0,
  "hint": "Worauf bezieht sich das zweite „das“?",
  "why": "Das zweite „das“ bezieht sich auf „Auto“. Es ist ein Relativpronomen und wird mit einem s geschrieben.",
  "kompetenz": "K2",
  "level": 2
 },
 {
  "id": "r5",
  "topic": "gks",
  "type": "choice",
  "q": "Warum wird „Lesen“ in „Das Lesen macht Spaß.“ großgeschrieben?",
  "options": [
   "Das Verb wird als Nomen gebraucht, erkennbar am Artikel „das“",
   "Weil es am Satzanfang steht",
   "Weil es ein Fremdwort ist",
   "Weil es besonders wichtig ist"
  ],
  "answer": 0,
  "hint": "Welches Wort steht vor „Lesen“?",
  "why": "Nach dem Artikel „das“ wird das Verb als Nomen gebraucht. Nominalisierte Verben schreibt man groß.",
  "kompetenz": "K2",
  "level": 1
 },
 {
  "id": "r6",
  "topic": "gks",
  "type": "choice",
  "q": "Warum schreibt man „heute Abend“ mit großem A?",
  "options": [
   "Tageszeiten nach „heute“, „gestern“ und „morgen“ werden großgeschrieben",
   "Weil „Abend“ am Satzende steht",
   "Weil „heute“ ein Nomen ist",
   "Weil Zeitangaben immer klein sind"
  ],
  "answer": 0,
  "hint": "Welche Wörter stehen direkt vor „Abend“?",
  "why": "Tageszeiten nach heute, gestern und morgen werden großgeschrieben.",
  "kompetenz": "K2",
  "level": 2
 },
 {
  "id": "r7",
  "topic": "hns",
  "type": "choice",
  "q": "Woran erkennst du „weil es regnet“ als Nebensatz?",
  "options": [
   "An der einleitenden Konjunktion und dem gebeugten Verb am Ende",
   "Er ist kürzer als der Hauptsatz",
   "Er steht immer am Satzende",
   "Er enthält kein Verb"
  ],
  "answer": 0,
  "hint": "Wo steht das Verb?",
  "why": "Ein Nebensatz beginnt meist mit einer Konjunktion, und das gebeugte Verb steht am Ende.",
  "kompetenz": "K2",
  "level": 1
 },
 {
  "id": "r8",
  "topic": "hns",
  "type": "choice",
  "q": "Warum ist „Wenn du willst“ allein kein vollständiger Satz?",
  "options": [
   "Ein Nebensatz braucht einen Hauptsatz, zu dem er gehört",
   "Weil das Verb fehlt",
   "Weil das Subjekt fehlt",
   "Weil er zu kurz ist"
  ],
  "answer": 0,
  "hint": "Kann der Satz allein stehen?",
  "why": "Nebensätze können nicht allein stehen. Sie hängen von einem Hauptsatz ab.",
  "kompetenz": "K2",
  "level": 2
 },
 {
  "id": "r9",
  "topic": "kongr",
  "type": "choice",
  "q": "Warum heißt es „Die Zahl der Teilnehmer ist gestiegen“?",
  "options": [
   "Das Subjekt ist „die Zahl“ (Singular), „der Teilnehmer“ ist nur eine Ergänzung",
   "Weil „Teilnehmer“ im Plural steht",
   "Weil sich das Prädikat nach dem letzten Wort richtet",
   "Weil „gestiegen“ den Singular verlangt"
  ],
  "answer": 0,
  "hint": "Wer oder was ist gestiegen?",
  "why": "Das Prädikat richtet sich nach dem Subjekt „die Zahl“ und nicht nach der Ergänzung „der Teilnehmer“.",
  "kompetenz": "K2",
  "level": 2
 },
 {
  "id": "r10",
  "topic": "kongr",
  "type": "choice",
  "q": "Wie bestimmst du die Verbform bei „Du und deine Schwester ___ eingeladen“?",
  "options": [
   "„du und deine Schwester“ entspricht „ihr“, also „seid“",
   "Das erste Wort entscheidet, also „bist“",
   "Das letzte Wort entscheidet, also „ist“",
   "Es gilt immer die Grundform „sein“"
  ],
  "answer": 0,
  "hint": "Durch welches Pronomen lässt sich das Subjekt ersetzen?",
  "why": "„du und deine Schwester“ lässt sich durch „ihr“ ersetzen. Deshalb: „ihr seid“.",
  "transfer": true,
  "kompetenz": "K2",
  "level": 2
 },
 {
  "id": "r11",
  "topic": "komma2",
  "type": "choice",
  "q": "Warum steht in „Er ging, ohne ein Wort zu sagen.“ ein Komma?",
  "options": [
   "Infinitivgruppen mit „ohne … zu“ werden durch Komma abgetrennt",
   "Weil „ging“ ein Verb ist",
   "Weil vor „ohne“ immer ein Komma steht",
   "Weil der Satz lang ist"
  ],
  "answer": 0,
  "hint": "Wie beginnt die Infinitivgruppe?",
  "why": "Infinitivgruppen mit „um“, „ohne“, „statt“ oder „anstatt“ werden immer durch Komma abgetrennt.",
  "kompetenz": "K2",
  "level": 2
 },
 {
  "id": "r12",
  "topic": "komma2",
  "type": "choice",
  "q": "Warum steht in „Wir kauften Äpfel, Birnen und Orangen.“ kein Komma vor „und“?",
  "options": [
   "„und“ verbindet die letzten Glieder der Aufzählung",
   "Weil „Orangen“ ein Nomen ist",
   "Weil vor „und“ nie ein Komma stehen darf",
   "Weil der Satz kurz ist"
  ],
  "answer": 0,
  "hint": "Was macht „und“ in einer Aufzählung?",
  "why": "„und“ ersetzt das Komma zwischen den letzten beiden Gliedern einer Aufzählung.",
  "kompetenz": "K2",
  "level": 1
 },
 {
  "id": "r13",
  "topic": "gleich",
  "type": "choice",
  "q": "Warum schreibt man „Ihr seid müde.“ mit d?",
  "options": [
   "„seid“ ist eine Form von „sein“ (Probe: ihr wart)",
   "Weil es um einen Zeitraum geht",
   "Weil das Wort am Satzende steht",
   "Weil es ein Nomen ist"
  ],
  "answer": 0,
  "hint": "Probiere „ihr wart“.",
  "why": "„seid“ ist die Form von „sein“ für „ihr“. Die Probe „ihr wart“ passt.",
  "kompetenz": "K2",
  "level": 1
 },
 {
  "id": "r14",
  "topic": "gleich",
  "type": "choice",
  "q": "Was bedeutet „wider“ in „wider Erwarten“?",
  "options": [
   "gegen",
   "erneut",
   "zurück",
   "schon"
  ],
  "answer": 0,
  "hint": "Probiere die Bedeutungen als Ersatz.",
  "why": "„wider“ heißt „gegen“: „gegen Erwarten“. Mit „ie“ wäre es „erneut“ oder „zurück“.",
  "kompetenz": "K2",
  "level": 2
 },
 {
  "id": "f10",
  "topic": "dass",
  "type": "fix",
  "kompetenz": "K4",
  "level": 1,
  "q": "Dieser Text enthält mehrere Fehler. Tippe die fehlerhaften Wörter an und schreibe die richtige Form darunter. Fehlt ein Komma, tippe auf das Wort davor und schreibe es mit Komma auf.",
  "words": [
   "Ich",
   "weiß",
   "das",
   "du",
   "recht",
   "hast."
  ],
  "errors": [
   {
    "i": 1,
    "fix": [
     "weiß,"
    ]
   },
   {
    "i": 2,
    "fix": [
     "dass"
    ]
   }
  ],
  "cs": true,
  "hint": "Es gibt zwei Fehler: einen bei der Satzzeichensetzung und einen bei der Schreibung.",
  "why": "Vor dem Nebensatz fehlt ein Komma („weiß,“), und die Konjunktion wird „dass“ geschrieben."
 },
 {
  "id": "f11",
  "topic": "hns",
  "type": "fix",
  "kompetenz": "K4",
  "level": 1,
  "q": "Dieser Text enthält mehrere Fehler. Tippe die fehlerhaften Wörter an und schreibe die richtige Form darunter. Fehlt ein Komma, tippe auf das Wort davor und schreibe es mit Komma auf.",
  "words": [
   "Wir",
   "bleiben",
   "zu",
   "Hause",
   "weil",
   "es",
   "regnet.",
   "Sie",
   "lacht",
   "obwohl",
   "sie",
   "müde",
   "ist."
  ],
  "errors": [
   {
    "i": 3,
    "fix": [
     "Hause,"
    ]
   },
   {
    "i": 8,
    "fix": [
     "lacht,"
    ]
   }
  ],
  "cs": true,
  "hint": "Suche die Nebensätze. Wo beginnen sie?",
  "why": "Die Nebensätze „weil es regnet“ und „obwohl sie müde ist“ werden vom Hauptsatz durch Komma getrennt."
 },
 {
  "id": "f2",
  "topic": "gks",
  "type": "fix",
  "kompetenz": "K4",
  "level": 1,
  "q": "Dieser Text enthält mehrere Fehler. Tippe die fehlerhaften Wörter an und schreibe die richtige Form darunter. Fehlt ein Komma, tippe auf das Wort davor und schreibe es mit Komma auf.",
  "words": [
   "Gestern",
   "abend",
   "habe",
   "ich",
   "beim",
   "lesen",
   "die",
   "zeit",
   "vergessen."
  ],
  "errors": [
   {
    "i": 1,
    "fix": [
     "Abend"
    ]
   },
   {
    "i": 5,
    "fix": [
     "Lesen"
    ]
   },
   {
    "i": 7,
    "fix": [
     "Zeit"
    ]
   }
  ],
  "cs": true,
  "hint": "Drei Wörter sind falsch geschrieben. Achte auf Tageszeit, Nominalisierung und Nomen.",
  "why": "„gestern Abend“ (Tageszeit), „beim Lesen“ (nominalisiertes Verb) und „die Zeit“ (Nomen) werden großgeschrieben."
 },
 {
  "id": "f1",
  "topic": "dass",
  "type": "fix",
  "kompetenz": "K4",
  "level": 2,
  "q": "Dieser Text enthält mehrere Fehler. Tippe die fehlerhaften Wörter an und schreibe die richtige Form darunter. Fehlt ein Komma, tippe auf das Wort davor und schreibe es mit Komma auf.",
  "words": [
   "Ich",
   "glaube",
   "das",
   "er",
   "morgen",
   "kommt.",
   "Er",
   "hat",
   "gesagt",
   "das",
   "er",
   "Zeit",
   "hat."
  ],
  "errors": [
   {
    "i": 1,
    "fix": [
     "glaube,"
    ]
   },
   {
    "i": 2,
    "fix": [
     "dass"
    ]
   },
   {
    "i": 8,
    "fix": [
     "gesagt,"
    ]
   },
   {
    "i": 9,
    "fix": [
     "dass"
    ]
   }
  ],
  "cs": true,
  "hint": "In beiden Sätzen fehlen ein Komma und die richtige Schreibung des Konjunktionswortes.",
  "why": "Vor jedem „dass“-Satz steht ein Komma, und die Konjunktion wird „dass“ geschrieben."
 },
 {
  "id": "f3",
  "topic": "gleich",
  "type": "fix",
  "kompetenz": "K4",
  "level": 2,
  "q": "Dieser Text enthält mehrere Fehler. Tippe die fehlerhaften Wörter an und schreibe die richtige Form darunter. Fehlt ein Komma, tippe auf das Wort davor und schreibe es mit Komma auf.",
  "words": [
   "Seit",
   "ihr",
   "schon",
   "lange",
   "hier?",
   "Ich",
   "bin",
   "wider",
   "da,",
   "seid",
   "gestern",
   "Abend."
  ],
  "errors": [
   {
    "i": 0,
    "fix": [
     "Seid"
    ]
   },
   {
    "i": 7,
    "fix": [
     "wieder"
    ]
   },
   {
    "i": 9,
    "fix": [
     "seit"
    ]
   }
  ],
  "cs": true,
  "hint": "Drei Wörter sind verwechselt. Probiere „wart“ und „erneut“.",
  "why": "„Seid ihr“ gehört zu „sein“. „wieder“ bedeutet „erneut“. „seit gestern“ gibt den Beginn eines Zeitraums an."
 },
 {
  "id": "f4",
  "topic": "komma2",
  "type": "fix",
  "kompetenz": "K4",
  "level": 2,
  "q": "Dieser Text enthält mehrere Fehler. Tippe die fehlerhaften Wörter an und schreibe die richtige Form darunter. Fehlt ein Komma, tippe auf das Wort davor und schreibe es mit Komma auf.",
  "words": [
   "Sie",
   "kaufte",
   "Äpfel",
   "Birnen",
   "und",
   "Orangen",
   "um",
   "einen",
   "Obstsalat",
   "zu",
   "machen."
  ],
  "errors": [
   {
    "i": 2,
    "fix": [
     "Äpfel,"
    ]
   },
   {
    "i": 5,
    "fix": [
     "Orangen,"
    ]
   }
  ],
  "cs": true,
  "hint": "Eine Aufzählung und eine Infinitivgruppe: Wo fehlt jeweils das Komma?",
  "why": "Die Aufzählung wird durch Komma getrennt (nicht vor „und“). Die Infinitivgruppe „um … zu“ wird abgetrennt."
 },
 {
  "id": "f5",
  "topic": "komma",
  "type": "fix",
  "kompetenz": "K4",
  "level": 2,
  "q": "Dieser Text enthält mehrere Fehler. Tippe die fehlerhaften Wörter an und schreibe die richtige Form darunter. Fehlt ein Komma, tippe auf das Wort davor und schreibe es mit Komma auf.",
  "words": [
   "Als",
   "wir",
   "ankamen",
   "war",
   "es",
   "schon",
   "spät.",
   "Die",
   "Gäste",
   "die",
   "lange",
   "gewartet",
   "hatten",
   "waren",
   "müde."
  ],
  "errors": [
   {
    "i": 2,
    "fix": [
     "ankamen,"
    ]
   },
   {
    "i": 8,
    "fix": [
     "Gäste,"
    ]
   },
   {
    "i": 12,
    "fix": [
     "hatten,"
    ]
   }
  ],
  "cs": true,
  "hint": "Es gibt einen vorangestellten Nebensatz und einen Relativsatz im zweiten Satz.",
  "why": "Der vorangestellte Nebensatz endet mit „ankamen“. Der Relativsatz „die lange gewartet hatten“ wird beidseitig abgetrennt."
 },
 {
  "id": "f6",
  "topic": "kongr",
  "type": "fix",
  "kompetenz": "K4",
  "level": 2,
  "q": "Dieser Text enthält mehrere Fehler. Tippe die fehlerhaften Wörter an und schreibe die richtige Form darunter. Fehlt ein Komma, tippe auf das Wort davor und schreibe es mit Komma auf.",
  "words": [
   "Die",
   "Gruppe",
   "der",
   "Schüler",
   "haben",
   "das",
   "Projekt",
   "abgeschlossen.",
   "Die",
   "Zahl",
   "der",
   "Teilnehmer",
   "sind",
   "gestiegen."
  ],
  "errors": [
   {
    "i": 4,
    "fix": [
     "hat"
    ]
   },
   {
    "i": 12,
    "fix": [
     "ist"
    ]
   }
  ],
  "cs": true,
  "hint": "Finde in jedem Satz das Subjekt. Worauf bezieht sich das Prädikat?",
  "why": "Subjekt ist „die Gruppe“ (Singular), also „hat“, und „die Zahl“ (Singular), also „ist“."
 },
 {
  "id": "f9",
  "topic": "gks",
  "type": "fix",
  "kompetenz": "K4",
  "level": 2,
  "q": "Dieser Text enthält mehrere Fehler. Tippe die fehlerhaften Wörter an und schreibe die richtige Form darunter. Fehlt ein Komma, tippe auf das Wort davor und schreibe es mit Komma auf.",
  "words": [
   "Sehr",
   "geehrte",
   "Frau",
   "Berg,",
   "wir",
   "danken",
   "ihnen",
   "für",
   "ihre",
   "Anfrage",
   "und",
   "bitten",
   "sie,",
   "die",
   "Unterlagen",
   "bis",
   "Freitag",
   "zu",
   "schicken."
  ],
  "errors": [
   {
    "i": 6,
    "fix": [
     "Ihnen"
    ]
   },
   {
    "i": 8,
    "fix": [
     "Ihre"
    ]
   },
   {
    "i": 12,
    "fix": [
     "Sie,"
    ]
   }
  ],
  "cs": true,
  "hint": "Frau Berg wird höflich angesprochen. Welche Wörter beziehen sich auf sie?",
  "why": "Die höfliche Anrede („Sie“, „Ihnen“, „Ihre“) wird großgeschrieben.",
  "transfer": true,
  "checked": true
 },
 {
  "id": "f7",
  "topic": "dass",
  "type": "fix",
  "kompetenz": "K4",
  "level": 3,
  "q": "Dieser Text enthält mehrere Fehler. Tippe die fehlerhaften Wörter an und schreibe die richtige Form darunter. Fehlt ein Komma, tippe auf das Wort davor und schreibe es mit Komma auf.",
  "words": [
   "Gestern",
   "abend",
   "rief",
   "mich",
   "meine",
   "Schwester",
   "an.",
   "Sie",
   "sagte",
   "das",
   "sie",
   "seid",
   "Tagen",
   "nichts",
   "von",
   "ihrem",
   "Bruder",
   "gehört",
   "hat."
  ],
  "errors": [
   {
    "i": 1,
    "fix": [
     "Abend"
    ]
   },
   {
    "i": 8,
    "fix": [
     "sagte,"
    ]
   },
   {
    "i": 9,
    "fix": [
     "dass"
    ]
   },
   {
    "i": 11,
    "fix": [
     "seit"
    ]
   }
  ],
  "cs": true,
  "hint": "Vier Fehler aus drei Themenbereichen: Tageszeit, Nebensatz, das/dass und seit/seid.",
  "why": "„gestern Abend“, „sagte, dass“ (Komma und Konjunktion), „seit Tagen“ (Beginn eines Zeitraums).",
  "transfer": true
 },
 {
  "id": "f8",
  "topic": "komma2",
  "type": "fix",
  "kompetenz": "K4",
  "level": 3,
  "q": "Dieser Text enthält mehrere Fehler. Tippe die fehlerhaften Wörter an und schreibe die richtige Form darunter. Fehlt ein Komma, tippe auf das Wort davor und schreibe es mit Komma auf.",
  "words": [
   "Mein",
   "Onkel",
   "der",
   "in",
   "Wien",
   "lebt",
   "kam",
   "zu",
   "Besuch",
   "ohne",
   "vorher",
   "anzurufen."
  ],
  "errors": [
   {
    "i": 1,
    "fix": [
     "Onkel,"
    ]
   },
   {
    "i": 5,
    "fix": [
     "lebt,"
    ]
   },
   {
    "i": 8,
    "fix": [
     "Besuch,"
    ]
   }
  ],
  "cs": true,
  "hint": "Ein Relativsatz steckt im Hauptsatz, und am Ende steht eine Infinitivgruppe mit „ohne“.",
  "why": "Der Relativsatz „der in Wien lebt“ wird beidseitig abgetrennt, die Infinitivgruppe „ohne vorher anzurufen“ wird abgetrennt.",
  "transfer": true
 },
 {
  "id": "dx1",
  "topic": "dass",
  "type": "pick",
  "q": "In diesem Satz ist ein Wort falsch geschrieben. Tippe es an.",
  "words": [
   "Er",
   "sagte,",
   "dass",
   "das",
   "Buch,",
   "dass",
   "er",
   "gelesen",
   "hat,",
   "spannend",
   "war."
  ],
  "wrong": 5,
  "fix": "das",
  "hint": "Es kommen drei Wörter vor, die „das“ oder „dass“ sein können. Eines ist falsch.",
  "why": "Das zweite Wort („das Buch“) ist ein Artikel, das dritte bezieht sich auf „Buch“ (Ersatz „welches“): „das Buch, das er gelesen hat“.",
  "transfer": true,
  "level": 3,
  "kompetenz": "K4"
 },
 {
  "id": "dx2",
  "topic": "dass",
  "type": "choice",
  "q": "Welche Schreibung ist richtig? „Ich hoffe, ___ das Paket, ___ du bestellt hast, bald ankommt.“",
  "options": [
   "dass … das",
   "das … dass",
   "das … das",
   "dass … dass"
  ],
  "answer": 0,
  "hint": "Prüfe jede Lücke einzeln: Nebensatz oder Bezug auf „Paket“?",
  "why": "Die erste Lücke leitet den Nebensatz ein („dass“). Die zweite bezieht sich auf „Paket“ (Ersatz „welches“): „das“.",
  "transfer": true,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "dx3",
  "topic": "dass",
  "type": "choice",
  "q": "Welche Schreibung ist richtig? „Das Mädchen, ___ ich traf, sagte, ___ sie müde ist.“",
  "options": [
   "das … dass",
   "dass … das",
   "das … das",
   "dass … dass"
  ],
  "answer": 0,
  "hint": "Welche Lücke bezieht sich auf „Mädchen“?",
  "why": "Die erste Lücke ist ein Relativpronomen zu „Mädchen“ („das“), die zweite leitet einen Nebensatz ein („dass“).",
  "transfer": true,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "gx1",
  "topic": "gks",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Er hat viel Neues gelernt, aber nichts Wichtiges behalten.",
   "Er hat viel neues gelernt, aber nichts wichtiges behalten.",
   "Er hat viel Neues gelernt, aber nichts wichtiges behalten.",
   "Er hat viel neues gelernt, aber nichts Wichtiges behalten."
  ],
  "answer": 0,
  "hint": "Nach „viel“ und „nichts“ werden Adjektive nominalisiert.",
  "why": "Nach Mengenwörtern wie „viel“ und „nichts“ werden Adjektive großgeschrieben: viel Neues, nichts Wichtiges.",
  "transfer": true,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "gx2",
  "topic": "gks",
  "type": "pick",
  "q": "In diesem Satz ist ein Wort falsch geschrieben. Tippe es an.",
  "words": [
   "Beim",
   "lesen",
   "des",
   "Briefes",
   "bemerkte",
   "sie,",
   "dass",
   "das",
   "Wichtigste",
   "fehlte."
  ],
  "wrong": 1,
  "fix": "Lesen",
  "hint": "Ein Wort ist falsch geschrieben. Achte auf die Wörter vor dem Komma.",
  "why": "„beim Lesen“ (bei dem Lesen): Das Verb wird als Nomen gebraucht und großgeschrieben. „das Wichtigste“ ist richtig.",
  "transfer": true,
  "level": 3,
  "kompetenz": "K4"
 },
 {
  "id": "gx3",
  "topic": "gks",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Wir treffen uns heute Abend und morgen früh.",
   "Wir treffen uns heute abend und morgen Früh.",
   "Wir treffen uns Heute Abend und Morgen früh.",
   "Wir treffen uns heute abend und morgen früh."
  ],
  "answer": 0,
  "hint": "Tageszeit oder Adverb? Prüfe jedes Wortpaar einzeln.",
  "why": "„heute Abend“ ist eine Tageszeit (groß), „morgen früh“ ein Adverb mit Zeitangabe (klein).",
  "transfer": true,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "hx1",
  "topic": "hns",
  "type": "choice",
  "q": "Wie viele Nebensätze enthält der Satz? „Ich weiß, dass der Mann, den du gesehen hast, krank ist, weil er nicht schlafen kann.“",
  "options": [
   "1",
   "2",
   "3",
   "4"
  ],
  "answer": 2,
  "hint": "Suche alle Einleitungen und prüfe die Verbstellung. Auch ein Relativsatz zählt.",
  "why": "Es sind drei Nebensätze: „dass der Mann … krank ist“, der Relativsatz „den du gesehen hast“ und „weil er nicht schlafen kann“.",
  "transfer": true,
  "keep": true,
  "level": 3,
  "kompetenz": "K1"
 },
 {
  "id": "hx2",
  "topic": "hns",
  "type": "choice",
  "q": "Welche Wortgruppe ist ein Nebensatz zweiten Grades im Satz „Er sagte, dass sie wisse, was er wolle.“?",
  "options": [
   "was er wolle",
   "dass sie wisse",
   "Er sagte",
   "dass sie wisse, was er wolle"
  ],
  "answer": 0,
  "hint": "Welcher Nebensatz hängt nicht vom Hauptsatz, sondern von einem anderen Nebensatz ab?",
  "why": "„was er wolle“ hängt von „wisse“ ab, also von einem Nebensatz. Das ist ein Nebensatz zweiten Grades.",
  "transfer": true,
  "level": 3,
  "kompetenz": "K1",
  "checked": true
 },
 {
  "id": "hx3",
  "topic": "hns",
  "type": "choice",
  "q": "Welche Aussage stimmt für „Als er ankam, wusste er nicht, ob sie noch da war.“?",
  "options": [
   "Der Satz enthält einen Hauptsatz und zwei Nebensätze",
   "Der Satz enthält zwei Hauptsätze und einen Nebensatz",
   "Der Satz enthält drei Hauptsätze",
   "Der Satz enthält einen Hauptsatz und keinen Nebensatz"
  ],
  "answer": 0,
  "hint": "Suche das gebeugte Verb am Satzende in den Teilen mit „Als“ und „ob“.",
  "why": "Hauptsatz: „wusste er nicht“. Nebensätze: „Als er ankam“ und „ob sie noch da war“.",
  "transfer": true,
  "level": 3,
  "kompetenz": "K1"
 },
 {
  "id": "z1",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Wir wollen das Licht abschalten.",
   "Wir wollen das Licht ab schalten.",
   "Wir wollen das Licht Ab schalten.",
   "Wir wollen das Licht ab-schalten."
  ],
  "answer": 0,
  "hint": "Ist „ab“ hier ein Verbzusatz?",
  "why": "Verbzusatz und Verb schreibt man im Infinitiv zusammen: abschalten.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "z2",
  "topic": "gzs",
  "type": "choice",
  "q": "„Er musste sich an der Kasse ___.“",
  "options": [
   "anstellen",
   "an stellen"
  ],
  "answer": 0,
  "hint": "Welches Verb meint „sich in die Schlange stellen“?",
  "why": "„sich anstellen“ ist ein Verb mit Verbzusatz und wird im Infinitiv zusammengeschrieben.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "z3",
  "topic": "gzs",
  "type": "gap",
  "q": "„Alle Schüler sollen am Projekt ___.“ (teil + nehmen)",
  "accepted": [
   "teilnehmen"
  ],
  "hint": "Verbzusatz und Verb zusammen, alles klein.",
  "why": "„teilnehmen“ ist ein Verb mit Verbzusatz. Im Infinitiv schreibt man es zusammen.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "z4",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Das Konzert wird morgen stattfinden.",
   "Das Konzert wird morgen statt finden.",
   "Das Konzert wird morgen Statt finden."
  ],
  "answer": 0,
  "hint": "„statt“ ist hier ein Verbzusatz.",
  "why": "„stattfinden“ schreibt man zusammen (Er findet statt).",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "z5",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Ich habe zu viel gegessen.",
   "Ich habe zuviel gegessen.",
   "Ich habe zu Viel gegessen."
  ],
  "answer": 0,
  "hint": "Es sind zwei Wörter, beide klein.",
  "why": "„zu viel“ schreibt man getrennt und klein.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "z6",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Es ist immer noch kalt.",
   "Es ist immernoch kalt.",
   "Es ist Immer noch kalt."
  ],
  "answer": 0,
  "hint": "Zwei Wörter, mitten im Satz klein.",
  "why": "„immer noch“ schreibt man getrennt.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "z7",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Im Sommer ist es voll, vor allem im August.",
   "Im Sommer ist es voll, vorallem im August.",
   "Im Sommer ist es voll, vor Allem im August."
  ],
  "answer": 0,
  "hint": "Es sind drei kurze Wörter, alle klein.",
  "why": "„vor allem“ schreibt man getrennt und klein.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "z8",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Wir brauchen unter anderem Mehl und Eier.",
   "Wir brauchen unteranderem Mehl und Eier.",
   "Wir brauchen Unter anderem Mehl und Eier."
  ],
  "answer": 0,
  "hint": "Drei Wörter, alle klein.",
  "why": "„unter anderem“ schreibt man getrennt und klein.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "z9",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Auf einmal wurde es dunkel.",
   "Aufeinmal wurde es dunkel.",
   "Auf Einmal wurde es dunkel."
  ],
  "answer": 0,
  "hint": "Satzanfang: nur das erste Wort wird großgeschrieben.",
  "why": "„auf einmal“ schreibt man getrennt, am Satzanfang nur „Auf“ groß.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "z10",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Er schaltet das Radio ab.",
   "Er abschaltet das Radio.",
   "Er ab schaltet das Radio.",
   "Er schaltet ab das Radio."
  ],
  "answer": 0,
  "hint": "Was passiert mit dem Verbzusatz im Hauptsatz?",
  "why": "Im Hauptsatz steht der Verbzusatz getrennt hinten: Er schaltet das Radio ab.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "z11",
  "topic": "gzs",
  "type": "choice",
  "q": "Woran erkennst du ein Verb mit Verbzusatz?",
  "options": [
   "Im Hauptsatz steht der Zusatz getrennt hinten: Er schaltet ab",
   "Es beginnt mit einem Großbuchstaben",
   "Es endet immer auf -en",
   "Es steht immer im Nebensatz"
  ],
  "answer": 0,
  "hint": "Wie sieht das Verb im Hauptsatz aus?",
  "why": "Der Verbzusatz wird im Hauptsatz abgetrennt und steht hinten („Er schaltet ab“). Im Infinitiv schreibt man ihn mit dem Verb zusammen.",
  "kompetenz": "K2",
  "level": 1
 },
 {
  "id": "z12",
  "topic": "gzs",
  "type": "gap",
  "q": "„Er hat den Fernseher ___.“ (an + schalten, Partizip)",
  "accepted": [
   "angeschaltet"
  ],
  "hint": "Bildung des Partizips mit -ge- in der Mitte.",
  "why": "Beim Partizip steht „ge“ zwischen Verbzusatz und Verb: angeschaltet.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "z13",
  "topic": "gzs",
  "type": "gap",
  "q": "„Wir wollen morgen alle ___.“ (zusammen + arbeiten)",
  "accepted": [
   "zusammenarbeiten"
  ],
  "hint": "Verbzusatz und Verb ohne Leerzeichen.",
  "why": "„zusammenarbeiten“ ist ein Verb mit Verbzusatz und wird zusammengeschrieben.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "z14",
  "topic": "gzs",
  "type": "gap",
  "q": "„Er wollte das Geheimnis nicht ___.“ (preis + geben)",
  "accepted": [
   "preisgeben"
  ],
  "hint": "Verbzusatz und Verb zusammen.",
  "why": "„preisgeben“ schreibt man zusammen (Er gibt es preis).",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "z15",
  "topic": "gzs",
  "type": "choice",
  "q": "„Sie will morgen kurz bei uns ___.“",
  "options": [
   "vorbeikommen",
   "vorbei kommen"
  ],
  "answer": 0,
  "hint": "Wie sieht das Verb im Hauptsatz aus: „Sie kommt vorbei“?",
  "why": "„vorbeikommen“ ist ein Verb mit Verbzusatz und wird im Infinitiv zusammengeschrieben.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "z16",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Es regnete. Nichtsdestotrotz gingen wir spazieren.",
   "Es regnete. Nichts desto trotz gingen wir spazieren.",
   "Es regnete. Nichtsdesto trotz gingen wir spazieren."
  ],
  "answer": 0,
  "hint": "Das Wort wird in einem Stück geschrieben.",
  "why": "„nichtsdestotrotz“ schreibt man zusammen.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "z17",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Er hat zumindest den guten Willen gezeigt.",
   "Er hat zu mindest den guten Willen gezeigt.",
   "Er hat zu Mindest den guten Willen gezeigt."
  ],
  "answer": 0,
  "hint": "Ein Wort, klein.",
  "why": "„zumindest“ schreibt man zusammen und klein.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "z18",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Es kamen insgesamt fünfzig Gäste.",
   "Es kamen ins gesamt fünfzig Gäste.",
   "Es kamen Insgesamt fünfzig Gäste."
  ],
  "answer": 0,
  "hint": "Ein Wort, klein.",
  "why": "„insgesamt“ schreibt man zusammen.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "z19",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Darüber hinaus gibt es noch weitere Gründe.",
   "Darüberhinaus gibt es noch weitere Gründe.",
   "Darüber Hinaus gibt es noch weitere Gründe."
  ],
  "answer": 0,
  "hint": "Zwei Wörter, nur das erste groß (Satzanfang).",
  "why": "„darüber hinaus“ schreibt man getrennt.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "z20",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Er sprang kopfüber ins Wasser.",
   "Er sprang kopf über ins Wasser.",
   "Er sprang Kopf über ins Wasser."
  ],
  "answer": 0,
  "hint": "Ein Wort, klein.",
  "why": "„kopfüber“ schreibt man zusammen und klein.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "z21",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Das kannst du mir nicht weismachen.",
   "Das kannst du mir nicht weis machen.",
   "Das kannst du mir nicht Weis machen."
  ],
  "answer": 0,
  "hint": "Ein Wort mit Verbzusatz.",
  "why": "„weismachen“ schreibt man zusammen.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "z22",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Die Gäste werden im Voraus informiert.",
   "Die Gäste werden im voraus informiert.",
   "Die Gäste werden imvoraus informiert."
  ],
  "answer": 0,
  "hint": "Zwei Wörter, das zweite ist ein Nomen.",
  "why": "„im Voraus“ schreibt man getrennt, „Voraus“ groß.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "z23",
  "topic": "gzs",
  "type": "choice",
  "q": "Wann schreibt man „an stellen“ getrennt?",
  "options": [
   "Wenn „an“ eine Präposition ist: Ich will das Glas an den Rand stellen",
   "Immer im Infinitiv",
   "Wenn der Satz mit „Er“ beginnt",
   "Wenn das Verb im Perfekt steht"
  ],
  "answer": 0,
  "hint": "Welche Wortart ist „an“ in „an den Rand“?",
  "why": "Bei Präposition + Nomen schreibt man getrennt: an den Rand stellen. Das Verb „anstellen“ hat dagegen einen Verbzusatz.",
  "kompetenz": "K2",
  "level": 2
 },
 {
  "id": "z24",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Des Weiteren findet die Sitzung online statt.",
   "Desweiteren findet die Sitzung online statt.",
   "Des weiteren findet die Sitzung online statt.",
   "Des Weiteren statt findet die Sitzung online."
  ],
  "answer": 0,
  "hint": "Zwei Fälle: „des Weiteren“ und „stattfinden“.",
  "why": "„des Weiteren“ schreibt man getrennt, „Weiteren“ groß. „stattfinden“ ist ein Verb mit Verbzusatz (findet … statt).",
  "transfer": true,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "z25",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Das Programm bleibt bis auf Weiteres unverändert.",
   "Das Programm bleibt bis auf weiteres unverändert.",
   "Das Programm bleibt bisaufweiteres unverändert.",
   "Das Programm bleibt bis auf Weiteres Unverändert."
  ],
  "answer": 0,
  "hint": "Dreiteilige Wendung mit einem Nomen.",
  "why": "„bis auf Weiteres“ schreibt man getrennt, „Weiteres“ groß.",
  "transfer": true,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "z26",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Im Folgenden erkläre ich das Verfahren im Einzelnen.",
   "Im folgenden erkläre ich das Verfahren im einzelnen.",
   "Imfolgenden erkläre ich das Verfahren im Einzelnen.",
   "Im Folgenden erkläre ich das Verfahren im einzelnen."
  ],
  "answer": 0,
  "hint": "Beide Wendungen enthalten ein großgeschriebenes Nomen.",
  "why": "„im Folgenden“ und „im Einzelnen“ schreibt man getrennt, mit großem Anfangsbuchstaben.",
  "transfer": true,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "z27",
  "topic": "gzs",
  "type": "choice",
  "q": "Welcher Satz ist richtig?",
  "options": [
   "Er hat nach wie vor recht und wird auch in Zukunft zu Hause arbeiten.",
   "Er hat nachwievor recht und wird auch in Zukunft zu Hause arbeiten.",
   "Er hat nach wie vor recht und wird auch inzukunft zu Hause arbeiten.",
   "Er hat nach wie vor recht und wird auch in Zukunft zuhause Arbeiten."
  ],
  "answer": 0,
  "hint": "Prüfe jede Wendung einzeln.",
  "why": "„nach wie vor“ und „in Zukunft“ schreibt man getrennt. „zu Hause“ schreibt man getrennt, „Hause“ groß. Das Verb „arbeiten“ bleibt klein.",
  "transfer": true,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "z28",
  "topic": "gzs",
  "type": "choice",
  "q": "Warum schreibt man „Wir wollen das Licht abschalten“, aber „Er schaltet das Licht ab“?",
  "options": [
   "Im Infinitiv steht der Verbzusatz vor dem Verb, im Hauptsatz wird er abgetrennt",
   "Weil „abschalten“ im Hauptsatz ein anderes Wort ist",
   "Weil im Hauptsatz immer getrennt geschrieben wird",
   "Weil „ab“ im Infinitiv ein Nomen ist"
  ],
  "answer": 0,
  "hint": "Wie verändert sich das Verb im Hauptsatz?",
  "why": "Verbzusatz und Verb bilden einen Wortteil, der im Hauptsatz getrennt wird. Im Infinitiv bleiben beide zusammen.",
  "kompetenz": "K2",
  "level": 3
 },
 {
  "id": "z29",
  "topic": "gzs",
  "type": "fix",
  "kompetenz": "K4",
  "level": 2,
  "q": "Dieser Text enthält mehrere Fehler. Tippe die fehlerhaften Wörter an und schreibe die richtige Form darunter. Fehlt ein Komma, tippe auf das Wort davor und schreibe es mit Komma auf.",
  "words": [
   "Ich",
   "habe",
   "zuviel",
   "gegessen",
   "und",
   "bin",
   "nachwievor",
   "müde."
  ],
  "errors": [
   {
    "i": 2,
    "fix": [
     "zu viel"
    ]
   },
   {
    "i": 6,
    "fix": [
     "nach wie vor"
    ]
   }
  ],
  "cs": true,
  "hint": "Zwei Wendungen sind zusammengeschrieben, die getrennt gehören.",
  "why": "„zu viel“ und „nach wie vor“ schreibt man getrennt."
 },
 {
  "id": "z30",
  "topic": "gzs",
  "type": "fix",
  "kompetenz": "K4",
  "level": 2,
  "q": "Dieser Text enthält mehrere Fehler. Tippe die fehlerhaften Wörter an und schreibe die richtige Form darunter. Fehlt ein Komma, tippe auf das Wort davor und schreibe es mit Komma auf.",
  "words": [
   "Er",
   "hat",
   "vorallem",
   "Gemüse",
   "eingekauft,",
   "unteranderem",
   "Möhren."
  ],
  "errors": [
   {
    "i": 2,
    "fix": [
     "vor allem"
    ]
   },
   {
    "i": 5,
    "fix": [
     "unter anderem"
    ]
   }
  ],
  "cs": true,
  "hint": "Zwei feste Wendungen sind zusammengeschrieben.",
  "why": "„vor allem“ und „unter anderem“ schreibt man getrennt."
 },
 {
  "id": "z31",
  "topic": "gzs",
  "type": "fix",
  "kompetenz": "K4",
  "level": 3,
  "q": "Dieser Text enthält mehrere Fehler. Tippe die fehlerhaften Wörter an und schreibe die richtige Form darunter. Fehlt ein Komma, tippe auf das Wort davor und schreibe es mit Komma auf.",
  "words": [
   "Des",
   "weiteren",
   "werden",
   "wir",
   "im",
   "folgenden",
   "die",
   "Ergebnisse",
   "im",
   "einzelnen",
   "erläutern."
  ],
  "errors": [
   {
    "i": 1,
    "fix": [
     "Weiteren"
    ]
   },
   {
    "i": 5,
    "fix": [
     "Folgenden"
    ]
   },
   {
    "i": 9,
    "fix": [
     "Einzelnen"
    ]
   }
  ],
  "cs": true,
  "hint": "Drei Nomen sind kleingeschrieben, die in festen Wendungen groß stehen.",
  "why": "„des Weiteren“, „im Folgenden“ und „im Einzelnen“ schreibt man mit großem Anfangsbuchstaben.",
  "transfer": true
 },
 {
  "id": "v1",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Ergebnis",
   "Ergebniss",
   "Ergebniß",
   "Ergebnies"
  ],
  "answer": 0,
  "hint": "Wörter auf -nis haben im Singular ein einfaches s.",
  "why": "Ergebnis, Mehrzahl Ergebnisse: Im Singular steht nur ein s.",
  "transfer": false,
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v2",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Kenntnis",
   "Kenntniss",
   "Kenntniß",
   "Kentnis"
  ],
  "answer": 0,
  "hint": "Wörter auf -nis haben im Singular ein einfaches s.",
  "why": "Kenntnis, Mehrzahl Kenntnisse.",
  "transfer": false,
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v3",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Verzeichnis",
   "Verzeichniss",
   "Verzeichniß",
   "Verzeichnies"
  ],
  "answer": 0,
  "hint": "Wörter auf -nis haben im Singular ein einfaches s.",
  "why": "Verzeichnis, Mehrzahl Verzeichnisse.",
  "transfer": false,
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v4",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Reparatur",
   "Reperatur",
   "Reparratur",
   "Reparatuhr"
  ],
  "answer": 0,
  "hint": "Denke an das Verb „reparieren“.",
  "why": "Reparatur gehört zu „reparieren“, deshalb mit a.",
  "transfer": false,
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v5",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Adresse",
   "Addresse",
   "Adrese",
   "Adreße"
  ],
  "answer": 0,
  "hint": "Wie oft kommen d und s vor?",
  "why": "Adresse: ein d, doppeltes s.",
  "transfer": false,
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v6",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Interesse",
   "Intresse",
   "Interese",
   "Interresse"
  ],
  "answer": 0,
  "hint": "Sprich in Silben: In-te-res-se.",
  "why": "Interesse: ein r, doppeltes s.",
  "transfer": false,
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v7",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Katastrophe",
   "Katastrofe",
   "Katastrophie",
   "Katastrophy"
  ],
  "answer": 0,
  "hint": "Das Wort kommt aus dem Griechischen.",
  "why": "Katastrophe schreibt man mit ph.",
  "transfer": false,
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v8",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Maschine",
   "Maschiene",
   "Mashine",
   "Maschinne"
  ],
  "answer": 0,
  "hint": "Französische Endung.",
  "why": "Maschine mit sch und der Endung -ine.",
  "transfer": false,
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v9",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Paket",
   "Packet",
   "Pakett",
   "Paquet"
  ],
  "answer": 0,
  "hint": "Nach dem a steht kein c.",
  "why": "Paket mit einfachem k.",
  "transfer": false,
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v10",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Tipp",
   "Tip",
   "Tihp"
  ],
  "answer": 0,
  "hint": "Kurzer Vokal: Doppelkonsonant.",
  "why": "Tipp mit pp nach kurzem i.",
  "transfer": false,
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v11",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Standard",
   "Standart",
   "Standhard",
   "Standert"
  ],
  "answer": 0,
  "hint": "Das Wort endet auf -d.",
  "why": "Standard mit d am Ende.",
  "transfer": false,
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v12",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Rückgrat",
   "Rückgrad",
   "Rückrat",
   "Rückgrath"
  ],
  "answer": 0,
  "hint": "Rücken + Grat (Kante).",
  "why": "Rückgrat mit t am Ende.",
  "transfer": false,
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v13",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Hobby",
   "Hobbie",
   "Hoby",
   "Hobi"
  ],
  "answer": 0,
  "hint": "Die Mehrzahl heißt Hobbys.",
  "why": "Hobby mit bb und -y.",
  "transfer": false,
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v14",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Rhythmus",
   "Rythmus",
   "Rhytmus",
   "Ritmus"
  ],
  "answer": 0,
  "hint": "Griechisches Wort mit rh und th.",
  "why": "Rhythmus: griechische Herkunft, deshalb rh und th.",
  "transfer": false,
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v15",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Karussell",
   "Karusell",
   "Karrussell",
   "Karusel"
  ],
  "answer": 0,
  "hint": "Nach kurzem Vokal steht ein Doppelkonsonant.",
  "why": "Karussell: ein r, doppeltes s, doppeltes l.",
  "transfer": false,
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v16",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Terrasse",
   "Terasse",
   "Terrase",
   "Terrasze"
  ],
  "answer": 0,
  "hint": "Nach kurzem Vokal steht ein Doppelkonsonant, hier zweimal.",
  "why": "Terrasse: rr und ss.",
  "transfer": false,
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v17",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Galerie",
   "Gallerie",
   "Galery",
   "Galerei"
  ],
  "answer": 0,
  "hint": "Ein l, Endung -ie.",
  "why": "Galerie mit einem l.",
  "transfer": false,
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v18",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Lizenz",
   "Lisenz",
   "Lizens",
   "Lizentz"
  ],
  "answer": 0,
  "hint": "Der Laut wird mit z geschrieben.",
  "why": "Lizenz mit z.",
  "transfer": false,
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v19",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Eiffelturm",
   "Eifelturm",
   "Eiffeltum",
   "Eifeltum"
  ],
  "answer": 0,
  "hint": "Der Name hat zwei f.",
  "why": "Eiffelturm: ff nach kurzem Vokal.",
  "transfer": false,
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v20",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Libyen",
   "Lybien",
   "Libien",
   "Lübien"
  ],
  "answer": 0,
  "hint": "Der Staat in Nordafrika.",
  "why": "Libyen: i und y.",
  "transfer": false,
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v21",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Philippinen",
   "Philipinen",
   "Phillipinen",
   "Filippinen"
  ],
  "answer": 0,
  "hint": "ph und zwei p.",
  "why": "Philippinen: ph und pp.",
  "transfer": false,
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v22",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Silhouette",
   "Silhuette",
   "Siluette",
   "Silhouete"
  ],
  "answer": 0,
  "hint": "Französisches Wort.",
  "why": "Silhouette mit h und ou.",
  "transfer": false,
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v23",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Ballett",
   "Ballet",
   "Balett",
   "Ballätt"
  ],
  "answer": 0,
  "hint": "Doppelkonsonanten ll und tt.",
  "why": "Ballett mit ll und tt.",
  "transfer": false,
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v24",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Attrappe",
   "Attrape",
   "Atrappe",
   "Attrappee"
  ],
  "answer": 0,
  "hint": "tt und pp.",
  "why": "Attrappe: doppeltes t und doppeltes p.",
  "transfer": false,
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v25",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Garderobe",
   "Garderrobe",
   "Gardarobe",
   "Garderobbe"
  ],
  "answer": 0,
  "hint": "Nur ein r nach de.",
  "why": "Garderobe schreibt man ohne Doppelkonsonanten.",
  "transfer": false,
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v26",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Sympathie",
   "Simpathie",
   "Sympatie",
   "Sympathi"
  ],
  "answer": 0,
  "hint": "Griechisches Wort mit y und th.",
  "why": "Sympathie: y, th, ie.",
  "transfer": false,
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v27",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Atmosphäre",
   "Atmosfäre",
   "Atmossphäre",
   "Atmosphere"
  ],
  "answer": 0,
  "hint": "ph, ä und nur ein s.",
  "why": "Atmosphäre mit ph und ä.",
  "transfer": false,
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v28",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Zucchini",
   "Zuchini",
   "Zucchinni",
   "Zuccini"
  ],
  "answer": 0,
  "hint": "Italienisches Wort mit cc.",
  "why": "Zucchini: zwei c, ein n.",
  "transfer": false,
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v29",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Kommilitone",
   "Komilitone",
   "Kommilitohne",
   "Commilitone"
  ],
  "answer": 0,
  "hint": "Zwei m, ein l.",
  "why": "Kommilitone: mm, ein l.",
  "transfer": true,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "v30",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Souterrain",
   "Suterrain",
   "Souterain",
   "Souterrein"
  ],
  "answer": 0,
  "hint": "Französisch: sou- und -rain.",
  "why": "Souterrain mit ou und rr.",
  "transfer": false,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "v31",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Portemonnaie",
   "Portemonaie",
   "Portmonnaie",
   "Portemonnai"
  ],
  "answer": 0,
  "hint": "Französisch: porte + monnaie.",
  "why": "Portemonnaie: porte, zwei n und die Endung -aie.",
  "transfer": true,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "v32",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Revanche",
   "Revansche",
   "Rewanche",
   "Revanshe"
  ],
  "answer": 0,
  "hint": "Französisches Wort mit -che.",
  "why": "Revanche mit v und ch.",
  "transfer": false,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "v33",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Ouvertüre",
   "Overtüre",
   "Ouvertühre",
   "Ouverture"
  ],
  "answer": 0,
  "hint": "Französisch: ou und ü.",
  "why": "Ouvertüre mit ou und ü.",
  "transfer": true,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "v34",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Chrysantheme",
   "Krysantheme",
   "Chrisantheme",
   "Chrysantemme"
  ],
  "answer": 0,
  "hint": "Griechisch: chrys- und -anthem-.",
  "why": "Chrysantheme mit ch, y und th.",
  "transfer": false,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "v35",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Diphtherie",
   "Diphterie",
   "Diftherie",
   "Diphtherrie"
  ],
  "answer": 0,
  "hint": "Zweimal h: ph und th.",
  "why": "Diphtherie mit ph und th.",
  "transfer": true,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "v36",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "Akquise",
   "Aquise",
   "Akwise",
   "Ackquise"
  ],
  "answer": 0,
  "hint": "Von lateinisch „acquirere“.",
  "why": "Akquise schreibt man mit kqu.",
  "transfer": false,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "v37",
  "topic": "schwierig",
  "type": "choice",
  "q": "Welche Schreibung ist richtig?",
  "options": [
   "adäquat",
   "adequat",
   "adäkwat",
   "addäquat"
  ],
  "answer": 0,
  "hint": "Von lateinisch „adaequatus“.",
  "why": "adäquat mit ä und qu.",
  "transfer": true,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "v50",
  "topic": "schwierig",
  "type": "choice",
  "q": "„Sie gab ihm einen ___.“",
  "options": [
   "Kuss",
   "Kuß",
   "Kus"
  ],
  "answer": 0,
  "hint": "Ist der Vokal kurz oder lang?",
  "why": "Nach kurzem Vokal schreibt man ss: Kuss.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v51",
  "topic": "schwierig",
  "type": "choice",
  "q": "„Zum ___ gab es Applaus.“",
  "options": [
   "Schluss",
   "Schluß",
   "Schlus"
  ],
  "answer": 0,
  "hint": "Ist der Vokal kurz oder lang?",
  "why": "Nach kurzem Vokal schreibt man ss: Schluss.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v52",
  "topic": "schwierig",
  "type": "choice",
  "q": "„Der ___ dauerte zwei Wochen.“ (Gerichtsverfahren)",
  "options": [
   "Prozess",
   "Prozeß",
   "Prozes"
  ],
  "answer": 0,
  "hint": "Ist der Vokal kurz oder lang?",
  "why": "Nach kurzem Vokal schreibt man ss: Prozess.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v53",
  "topic": "schwierig",
  "type": "choice",
  "q": "„Sie hat sich am ___ verletzt.“",
  "options": [
   "Fuß",
   "Fus",
   "Fuhs"
  ],
  "answer": 0,
  "hint": "Ist der Vokal kurz oder lang?",
  "why": "Nach langem Vokal schreibt man ß: Fuß.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v54",
  "topic": "schwierig",
  "type": "choice",
  "q": "„Wir wohnen in einer ruhigen ___.“",
  "options": [
   "Straße",
   "Strase",
   "Straeße"
  ],
  "answer": 0,
  "hint": "Ist der Vokal lang oder kurz?",
  "why": "Nach langem Vokal schreibt man ß: Straße.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v55",
  "topic": "schwierig",
  "type": "choice",
  "q": "„Wie ___ du?“",
  "options": [
   "heißt",
   "heißst",
   "heist"
  ],
  "answer": 0,
  "hint": "Diphthong ei: ss oder ß?",
  "why": "Nach einem Diphthong schreibt man ß: heißen, du heißt.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v56",
  "topic": "schwierig",
  "type": "choice",
  "q": "„Er ___ die Ruhe.“",
  "options": [
   "genießt",
   "genisst",
   "genießst"
  ],
  "answer": 0,
  "hint": "Langes i: ss oder ß?",
  "why": "Nach langem Vokal schreibt man ß: genießen, er genießt.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v57",
  "topic": "schwierig",
  "type": "choice",
  "q": "„Du ___ es doch selbst.“ (von „wissen“)",
  "options": [
   "weißt",
   "weist",
   "weisst"
  ],
  "answer": 0,
  "hint": "Welches Verb ist gemeint: wissen oder weisen?",
  "why": "„du weißt“ gehört zu „wissen“ und wird mit ß geschrieben.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v58",
  "topic": "schwierig",
  "type": "choice",
  "q": "„Du ___ den Ball fest.“",
  "options": [
   "hältst",
   "häldst",
   "hälst"
  ],
  "answer": 0,
  "hint": "Zum Verb „halten“.",
  "why": "„du hältst“ mit ä, wie „halten“ (a → ä), und -st.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v59",
  "topic": "schwierig",
  "type": "choice",
  "q": "„Er ___ das Fenster offen.“",
  "options": [
   "lässt",
   "läßt",
   "lasst"
  ],
  "answer": 0,
  "hint": "Zum Verb „lassen“.",
  "why": "„er lässt“: nach kurzem ä steht ss.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v60",
  "topic": "schwierig",
  "type": "choice",
  "q": "„Auf dem Feld sang eine ___.“ (Vogel)",
  "options": [
   "Lerche",
   "Lärche"
  ],
  "answer": 0,
  "hint": "Welcher Vogel singt hoch in der Luft?",
  "why": "Lerche ist der Vogel, Lärche ist der Nadelbaum.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v61",
  "topic": "schwierig",
  "type": "choice",
  "q": "„Die ___ verliert im Herbst ihre Nadeln.“ (Baum)",
  "options": [
   "Lerche",
   "Lärche"
  ],
  "answer": 1,
  "hint": "Welcher Nadelbaum wirft im Herbst die Nadeln ab?",
  "why": "Lärche ist der Nadelbaum, Lerche ist der Vogel.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v62",
  "topic": "schwierig",
  "type": "choice",
  "q": "„Die ___ der Gitarre riss.“",
  "options": [
   "Seite",
   "Saite"
  ],
  "answer": 1,
  "hint": "Wo ist die Gitarre betroffen?",
  "why": "Eine Saite gehört zu einem Instrument. Seite ist zum Beispiel die Buchseite.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v63",
  "topic": "schwierig",
  "type": "choice",
  "q": "„Das obere ___ des Auges zuckte.“",
  "options": [
   "Lied",
   "Lid"
  ],
  "answer": 1,
  "hint": "Gemeint ist ein Körperteil.",
  "why": "Lid (Augenlid) schreibt man ohne e. Ein Lied wird gesungen.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v64",
  "topic": "schwierig",
  "type": "choice",
  "q": "„Die Entführer hielten eine ___ fest.“ (Person)",
  "options": [
   "Geisel",
   "Geißel"
  ],
  "answer": 0,
  "hint": "Gemeint ist eine festgehaltene Person.",
  "why": "Geisel ist eine Person, die als Pfand festgehalten wird. Eine Geißel ist eine Peitsche.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v65",
  "topic": "schwierig",
  "type": "choice",
  "q": "„Die Seuche war eine ___ der Menschheit.“ (Plage)",
  "options": [
   "Geisel",
   "Geißel"
  ],
  "answer": 1,
  "hint": "Gemeint ist eine Plage, übertragen von „Peitsche“.",
  "why": "Geißel (Peitsche) wird auch für eine Plage gebraucht. Geisel ist eine festgehaltene Person.",
  "transfer": true,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "v66",
  "topic": "schwierig",
  "type": "choice",
  "q": "„Sie ___ jeden Morgen frischen Kaffee.“ (zerkleinern)",
  "options": [
   "mahlt",
   "malt"
  ],
  "answer": 0,
  "hint": "Gemeint ist das Zerkleinern.",
  "why": "mahlen (zerkleinern) schreibt man mit h, malen (mit Farbe) ohne h.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v67",
  "topic": "schwierig",
  "type": "choice",
  "q": "„Er ___ ein Bild.“ (mit Farbe)",
  "options": [
   "mahlt",
   "malt"
  ],
  "answer": 1,
  "hint": "Gemeint ist das Zeichnen mit Farbe.",
  "why": "malen (mit Farbe) schreibt man ohne h.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v68",
  "topic": "schwierig",
  "type": "gap",
  "q": "„Das ___ der Wahl wird morgen bekanntgegeben.“ (Resultat)",
  "accepted": [
   "Ergebnis"
  ],
  "hint": "Ein einfaches s am Ende.",
  "why": "Ergebnis hat im Singular ein einfaches s.",
  "level": 1,
  "kompetenz": "K3"
 },
 {
  "id": "v69",
  "topic": "schwierig",
  "type": "gap",
  "q": "„Auf dem Jahrmarkt fuhren wir mit dem ___.“ (Fahrgeschäft, das sich im Kreis dreht)",
  "accepted": [
   "Karussell"
  ],
  "hint": "Ein r, doppeltes s, doppeltes l.",
  "why": "Karussell: ein r, doppeltes s, doppeltes l.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v70",
  "topic": "schwierig",
  "type": "gap",
  "q": "„Wir tranken Kaffee auf der ___.“ (Freisitz am Haus)",
  "accepted": [
   "Terrasse"
  ],
  "hint": "Zwei r und zwei s.",
  "why": "Terrasse: rr und ss nach kurzem Vokal.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v71",
  "topic": "schwierig",
  "type": "gap",
  "q": "„Die ___ des Autos dauerte zwei Tage.“ (Instandsetzung)",
  "accepted": [
   "Reparatur"
  ],
  "hint": "Denke an „reparieren“.",
  "why": "Reparatur gehört zu „reparieren“, deshalb mit a.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v72",
  "topic": "schwierig",
  "type": "gap",
  "q": "„Die Musik hatte einen mitreißenden ___.“ (gleichmäßige Betonung)",
  "accepted": [
   "Rhythmus"
  ],
  "hint": "Griechisches Wort mit rh und th.",
  "why": "Rhythmus: griechische Herkunft, deshalb rh und th.",
  "level": 2,
  "kompetenz": "K3"
 },
 {
  "id": "v73",
  "topic": "schwierig",
  "type": "gap",
  "q": "„Nach der Vorlesung traf sie ihre ___.“ (Studienkollegen, Mehrzahl)",
  "accepted": [
   "Kommilitonen"
  ],
  "hint": "Zwei m, ein l.",
  "why": "Kommilitone: mm, ein l; Mehrzahl Kommilitonen.",
  "transfer": true,
  "level": 3,
  "kompetenz": "K3"
 },
 {
  "id": "v74",
  "topic": "schwierig",
  "type": "choice",
  "q": "Wann schreibt man ss, wann ß?",
  "options": [
   "Nach kurzem Vokal ss, nach langem Vokal oder Diphthong ß",
   "Am Wortende immer ß",
   "Am Wortanfang immer ss",
   "Vor „t“ immer ß"
  ],
  "answer": 0,
  "hint": "Sprich das Wort: Ist der Vokal kurz oder lang?",
  "why": "Nach kurzem Vokal schreibt man ss (Kuss, Schluss), nach langem Vokal oder Diphthong ß (Fuß, heißen).",
  "kompetenz": "K2",
  "level": 1
 },
 {
  "id": "v75",
  "topic": "schwierig",
  "type": "choice",
  "q": "Wie schreibt man Wörter auf -nis im Singular?",
  "options": [
   "Mit einem s: Ergebnis, Kenntnis; Mehrzahl -nisse",
   "Mit ss: Ergebniss",
   "Mit ß: Ergebniß",
   "Beliebig"
  ],
  "answer": 0,
  "hint": "Wie lautet die Mehrzahl?",
  "why": "Im Singular steht ein einfaches s (Ergebnis). In der Mehrzahl kommt ein zweites s dazu (Ergebnisse).",
  "kompetenz": "K2",
  "level": 2
 },
 {
  "id": "v76",
  "topic": "schwierig",
  "type": "fix",
  "kompetenz": "K4",
  "level": 2,
  "q": "Dieser Text enthält mehrere Fehler. Tippe die fehlerhaften Wörter an und schreibe die richtige Form darunter. Fehlt ein Komma, tippe auf das Wort davor und schreibe es mit Komma auf.",
  "words": [
   "Das",
   "Ergebniss",
   "der",
   "Reperatur",
   "war",
   "eine",
   "Katastrofe."
  ],
  "errors": [
   {
    "i": 1,
    "fix": [
     "Ergebnis"
    ]
   },
   {
    "i": 3,
    "fix": [
     "Reparatur"
    ]
   },
   {
    "i": 6,
    "fix": [
     "Katastrophe."
    ]
   }
  ],
  "cs": true,
  "hint": "Drei Wörter sind falsch geschrieben.",
  "why": "Ergebnis (einfaches s), Reparatur (zu „reparieren“), Katastrophe (ph)."
 },
 {
  "id": "v77",
  "topic": "schwierig",
  "type": "fix",
  "kompetenz": "K4",
  "level": 2,
  "q": "Dieser Text enthält mehrere Fehler. Tippe die fehlerhaften Wörter an und schreibe die richtige Form darunter. Fehlt ein Komma, tippe auf das Wort davor und schreibe es mit Komma auf.",
  "words": [
   "Wir",
   "saßen",
   "auf",
   "der",
   "Terasse,",
   "und",
   "der",
   "Rythmus",
   "der",
   "Trommeln",
   "war",
   "mitreißend."
  ],
  "errors": [
   {
    "i": 4,
    "fix": [
     "Terrasse,"
    ]
   },
   {
    "i": 7,
    "fix": [
     "Rhythmus"
    ]
   }
  ],
  "cs": true,
  "hint": "Zwei Wörter sind falsch geschrieben.",
  "why": "Terrasse (rr und ss) und Rhythmus (rh und th).",
  "transfer": true
 },
 {
  "id": "v78",
  "topic": "schwierig",
  "type": "fix",
  "kompetenz": "K4",
  "level": 2,
  "q": "Dieser Text enthält mehrere Fehler. Tippe die fehlerhaften Wörter an und schreibe die richtige Form darunter. Fehlt ein Komma, tippe auf das Wort davor und schreibe es mit Komma auf.",
  "words": [
   "Das",
   "Intresse",
   "an",
   "der",
   "Gallerie",
   "war",
   "groß,",
   "aber",
   "das",
   "Packet",
   "kam",
   "zu",
   "spät."
  ],
  "errors": [
   {
    "i": 1,
    "fix": [
     "Interesse"
    ]
   },
   {
    "i": 4,
    "fix": [
     "Galerie"
    ]
   },
   {
    "i": 9,
    "fix": [
     "Paket"
    ]
   }
  ],
  "cs": true,
  "hint": "Drei Wörter sind falsch geschrieben.",
  "why": "Interesse (ein r, doppeltes s), Galerie (ein l), Paket (ein k)."
 },
 {
  "id": "v79",
  "topic": "schwierig",
  "type": "fix",
  "kompetenz": "K4",
  "level": 3,
  "q": "Dieser Text enthält mehrere Fehler. Tippe die fehlerhaften Wörter an und schreibe die richtige Form darunter. Fehlt ein Komma, tippe auf das Wort davor und schreibe es mit Komma auf.",
  "words": [
   "Beim",
   "Prozeß",
   "wurde",
   "das",
   "Verzeichniss",
   "der",
   "Lizens",
   "vorgelesen,",
   "und",
   "zum",
   "Schluß",
   "gab",
   "es",
   "Applaus."
  ],
  "errors": [
   {
    "i": 1,
    "fix": [
     "Prozess"
    ]
   },
   {
    "i": 4,
    "fix": [
     "Verzeichnis"
    ]
   },
   {
    "i": 6,
    "fix": [
     "Lizenz"
    ]
   },
   {
    "i": 10,
    "fix": [
     "Schluss"
    ]
   }
  ],
  "cs": true,
  "hint": "Vier Fehler: zweimal ss/ß, einmal -nis, einmal z/s.",
  "why": "Prozess und Schluss (ss nach kurzem Vokal), Verzeichnis (einfaches s), Lizenz (z).",
  "transfer": true
 },
 {
  "id": "v80",
  "topic": "schwierig",
  "type": "pick",
  "q": "In diesem Satz ist ein Wort falsch geschrieben. Tippe es an.",
  "words": [
   "Sie",
   "schrieb",
   "ihre",
   "Addresse",
   "auf",
   "das",
   "Paket."
  ],
  "wrong": 3,
  "fix": "Adresse",
  "hint": "Wie oft kommen d und s vor?",
  "why": "Adresse: ein d, doppeltes s.",
  "level": 1,
  "kompetenz": "K4"
 },
 {
  "id": "v81",
  "topic": "schwierig",
  "type": "pick",
  "q": "In diesem Satz ist ein Wort falsch geschrieben. Tippe es an.",
  "words": [
   "Der",
   "Eifelturm",
   "ist",
   "ein",
   "Wahrzeichen",
   "von",
   "Paris."
  ],
  "wrong": 1,
  "fix": "Eiffelturm",
  "hint": "Der Name hat zwei f.",
  "why": "Eiffelturm: ff nach kurzem Vokal.",
  "level": 1,
  "kompetenz": "K4"
 },
 {
  "id": "v82",
  "topic": "schwierig",
  "type": "pick",
  "q": "In diesem Satz ist ein Wort falsch geschrieben. Tippe es an.",
  "words": [
   "Auf",
   "den",
   "Philipinen",
   "gibt",
   "es",
   "viele",
   "Inseln."
  ],
  "wrong": 2,
  "fix": "Philippinen",
  "hint": "ph und zwei p.",
  "why": "Philippinen: ph und pp.",
  "transfer": true,
  "level": 2,
  "kompetenz": "K4"
 }
];
