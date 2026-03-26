import { GrammarLesson } from '../types';

export const a1Grammar: GrammarLesson[] = [
  // ============================================
  // 1. Articles — Определителен и неопределителен член
  // ============================================
  {
    id: 'a1_articles',
    titleBG: 'Определителен и неопределителен член',
    titleIT: 'Articoli',
    level: 'A1',
    explanationBG: `В италианския език, както и в българския, съществуват членове (артикли). Важната разлика е, че в италианския членът се поставя ПРЕД съществителното, докато в българския се залепя СЛЕД него.

Например: "масата" = "la tavola", "столът" = "il tavolo".

ОПРЕДЕЛИТЕЛЕН ЧЛЕН (Articolo determinativo):
Мъжки род, ед. ч.:
• il — пред повечето съгласни: il libro (книгата), il gatto (котката)
• lo — пред s+съгласна, z, gn, ps, x: lo studente (студентът), lo zaino (раницата)
• l' — пред гласна: l'amico (приятелят)

Женски род, ед. ч.:
• la — пред съгласна: la casa (къщата)
• l' — пред гласна: l'amica (приятелката)

Мъжки род, мн. ч.:
• i — пред повечето съгласни: i libri (книгите)
• gli — пред гласна, s+съгласна, z, gn: gli studenti, gli amici

Женски род, мн. ч.:
• le — винаги: le case (къщите), le amiche (приятелките)

НЕОПРЕДЕЛИТЕЛЕН ЧЛЕН (Articolo indeterminativo):
Мъжки род:
• un — пред повечето съгласни и гласни: un libro, un amico
• uno — пред s+съгласна, z, gn, ps: uno studente, uno zaino

Женски род:
• una — пред съгласна: una casa, una donna
• un' — пред гласна: un'amica, un'idea`,
    examples: [
      {
        it: 'Il gatto dorme sul divano.',
        bg: 'Котката спи на дивана.',
        phonetic: 'Ил гато дорме сул дивано.',
      },
      {
        it: "L'acqua è fresca.",
        bg: 'Водата е прясна.',
        phonetic: "Лаква е фреска.",
      },
      {
        it: 'Ho un libro nuovo.',
        bg: 'Имам нова книга.',
        phonetic: 'О ун либро нуово.',
      },
      {
        it: 'Lo studente legge una rivista.',
        bg: 'Студентът чете едно списание.',
        phonetic: 'Ло студенте леджe уна ривиста.',
      },
      {
        it: 'Le ragazze parlano con gli amici.',
        bg: 'Момичетата говорят с приятелите.',
        phonetic: 'Ле рагаце парлано кон лий амичи.',
      },
    ],
    exercises: [
      {
        id: 'a1_articles_ex1',
        type: 'fill-blank',
        question: '___ libro è sul tavolo.',
        questionBG: 'Попълнете с правилния определителен член: "Книгата е на масата."',
        correctAnswer: 'Il',
        explanation: '"Libro" е съществително от мъжки род, започващо със съгласна, затова определителният член е "il".',
      },
      {
        id: 'a1_articles_ex2',
        type: 'choose-correct',
        question: 'Quale articolo? ___ studentessa studia.',
        questionBG: 'Кой член е правилен? "Студентката учи."',
        options: ['Il', 'La', 'Lo', 'Le'],
        correctAnswer: 'La',
        explanation: '"Studentessa" е от женски род, ед. ч. и започва със съгласна, затова членът е "la".',
      },
      {
        id: 'a1_articles_ex3',
        type: 'fill-blank',
        question: 'Ho ___ amica italiana.',
        questionBG: 'Попълнете с правилния неопределителен член: "Имам италианска приятелка."',
        correctAnswer: "un'",
        explanation: '"Amica" е от женски род и започва с гласна, затова неопределителният член е "un\'".',
      },
      {
        id: 'a1_articles_ex4',
        type: 'choose-correct',
        question: 'Quale articolo? ___ zaino è pesante.',
        questionBG: 'Кой член е правилен? "Раницата е тежка."',
        options: ['Il', 'Lo', 'La', 'Un'],
        correctAnswer: 'Lo',
        explanation: '"Zaino" започва с "z", затова определителният член за мъжки род е "lo".',
      },
      {
        id: 'a1_articles_ex5',
        type: 'fill-blank',
        question: '___ amici di Marco sono simpatici.',
        questionBG: 'Попълнете с правилния определителен член за мн. ч.: "Приятелите на Марко са симпатични."',
        correctAnswer: 'Gli',
        explanation: '"Amici" е мъжки род, мн. ч. и започва с гласна — затова членът е "gli".',
      },
      {
        id: 'a1_articles_ex6',
        type: 'choose-correct',
        question: 'Quale articolo indefinito? Voglio ___ caffè.',
        questionBG: 'Кой неопределителен член е правилен? "Искам едно кафе."',
        options: ['un', 'uno', 'una', "un'"],
        correctAnswer: 'un',
        explanation: '"Caffè" е от мъжки род и започва с обикновена съгласна, затова неопределителният член е "un".',
      },
    ],
  },

  // ============================================
  // 2. Nouns — Съществителни (род и число)
  // ============================================
  {
    id: 'a1_nouns',
    titleBG: 'Съществителни — род и число',
    titleIT: 'Sostantivi',
    level: 'A1',
    explanationBG: `Както в българския, в италианския език съществителните имат граматичен род — мъжки (maschile) и женски (femminile). За разлика от българския обаче, в италианския няма среден род.

РОД (Genere):
• Повечето съществителни на -o са от МЪЖКИ род: il libro (книга), il tavolo (маса), il ragazzo (момче)
• Повечето съществителни на -a са от ЖЕНСКИ род: la casa (къща), la ragazza (момиче), la porta (врата)
• Съществителните на -e могат да бъдат и двата рода — трябва да се запомнят: il fiore (цвете, м.р.), la notte (нощ, ж.р.)

ЧИСЛО (Numero):
Единствено число → Множествено число:
• -o → -i (м.р.): libro → libri, gatto → gatti
• -a → -e (ж.р.): casa → case, ragazza → ragazze
• -e → -i (м.р. и ж.р.): fiore → fiori, notte → notti

Изключения:
• Някои съществителни на -a са мъжки: il problema, il programma, il sistema
• Непроменяеми съществителни (обикновено чужди думи или думи с ударение): il bar → i bar, la città → le città, il caffè → i caffè`,
    examples: [
      {
        it: 'Il ragazzo mangia una mela.',
        bg: 'Момчето яде една ябълка.',
        phonetic: 'Ил рагацо манджа уна мела.',
      },
      {
        it: 'I libri sono sul tavolo.',
        bg: 'Книгите са на масата.',
        phonetic: 'И либри соно сул таволо.',
      },
      {
        it: 'Le case sono grandi.',
        bg: 'Къщите са големи.',
        phonetic: 'Ле казе соно гранди.',
      },
      {
        it: 'Il problema è difficile.',
        bg: 'Проблемът е труден.',
        phonetic: 'Ил проблема е дификле.',
      },
      {
        it: 'I fiori sono belli.',
        bg: 'Цветята са красиви.',
        phonetic: 'И фиори соно бели.',
      },
    ],
    exercises: [
      {
        id: 'a1_nouns_ex1',
        type: 'choose-correct',
        question: 'Qual è il genere? "Casa" è...',
        questionBG: 'Какъв е родът на "casa" (къща)?',
        options: ['maschile', 'femminile'],
        correctAnswer: 'femminile',
        explanation: '"Casa" завършва на -a и е от женски род (femminile). Повечето думи на -a са женски.',
      },
      {
        id: 'a1_nouns_ex2',
        type: 'fill-blank',
        question: 'Il plurale di "libro" è ___.',
        questionBG: 'Каква е формата за множествено число на "libro" (книга)?',
        correctAnswer: 'libri',
        explanation: 'Съществителните от мъжки род на -o правят множествено число с -i: libro → libri.',
      },
      {
        id: 'a1_nouns_ex3',
        type: 'fill-blank',
        question: 'Il plurale di "ragazza" è ___.',
        questionBG: 'Каква е формата за множествено число на "ragazza" (момиче)?',
        correctAnswer: 'ragazze',
        explanation: 'Съществителните от женски род на -a правят множествено число с -e: ragazza → ragazze.',
      },
      {
        id: 'a1_nouns_ex4',
        type: 'choose-correct',
        question: 'Qual è il genere? "Problema" è...',
        questionBG: 'Какъв е родът на "problema" (проблем)?',
        options: ['maschile', 'femminile'],
        correctAnswer: 'maschile',
        explanation: '"Problema" е изключение — въпреки че завършва на -a, е от мъжки род: il problema.',
      },
      {
        id: 'a1_nouns_ex5',
        type: 'fill-blank',
        question: 'Il plurale di "notte" è ___.',
        questionBG: 'Каква е формата за множествено число на "notte" (нощ)?',
        correctAnswer: 'notti',
        explanation: 'Съществителните на -e правят множествено число с -i: notte → notti.',
      },
      {
        id: 'a1_nouns_ex6',
        type: 'choose-correct',
        question: 'Qual è il plurale di "gatto"?',
        questionBG: 'Коя е формата за множествено число на "gatto" (котка)?',
        options: ['gatte', 'gatti', 'gattos', 'gatto'],
        correctAnswer: 'gatti',
        explanation: '"Gatto" е мъжки род на -o, множественото число е с -i: gatto → gatti.',
      },
    ],
  },

  // ============================================
  // 3. Essere & Avere — Основни глаголи
  // ============================================
  {
    id: 'a1_essere_avere',
    titleBG: 'Основни глаголи: essere и avere',
    titleIT: 'Verbi base',
    level: 'A1',
    explanationBG: `Двата най-важни глагола в италианския език са "essere" (съм) и "avere" (имам). Те са неправилни и трябва да се научат наизуст. Използват се и като спомагателни глаголи (подобно на "съм" и "имам" в българския).

ESSERE (съм):
• io sono — аз съм
• tu sei — ти си
• lui/lei è — той/тя е
• noi siamo — ние сме
• voi siete — вие сте
• loro sono — те са

AVERE (имам):
• io ho — аз имам
• tu hai — ти имаш
• lui/lei ha — той/тя има
• noi abbiamo — ние имаме
• voi avete — вие имате
• loro hanno — те имат

Забележка: Буквата "h" в "ho, hai, ha, hanno" НЕ се произнася! Тя е нямо "h".

Кога се използва essere:
• За описание: Sono stanco. (Уморен съм.)
• За националност: Sono bulgaro. (Българин съм.)
• За местоположение: Siamo a casa. (У дома сме.)

Кога се използва avere:
• За притежание: Ho un cane. (Имам куче.)
• За възраст: Ho 25 anni. (На 25 години съм.) — Внимание: в италианския се казва "имам години", не "съм на години"!
• За физически състояния: Ho fame. (Гладен съм.) — буквално "Имам глад"`,
    examples: [
      {
        it: 'Io sono bulgaro.',
        bg: 'Аз съм българин.',
        phonetic: 'Ио соно булгаро.',
      },
      {
        it: 'Tu hai un fratello?',
        bg: 'Ти имаш ли брат?',
        phonetic: 'Ту ай ун фрателло?',
      },
      {
        it: 'Lei è molto simpatica.',
        bg: 'Тя е много симпатична.',
        phonetic: 'Лей е молто симпатика.',
      },
      {
        it: 'Noi abbiamo fame.',
        bg: 'Ние сме гладни. (букв. Ние имаме глад.)',
        phonetic: 'Ной абиамо фаме.',
      },
      {
        it: 'Loro sono studenti.',
        bg: 'Те са студенти.',
        phonetic: 'Лоро соно студенти.',
      },
    ],
    exercises: [
      {
        id: 'a1_essere_avere_ex1',
        type: 'conjugation',
        question: 'Essere: noi ___',
        questionBG: 'Спрегнете "essere" за "noi" (ние):',
        correctAnswer: 'siamo',
        explanation: 'Формата на "essere" за "noi" е "siamo" — ние сме.',
      },
      {
        id: 'a1_essere_avere_ex2',
        type: 'conjugation',
        question: 'Avere: io ___',
        questionBG: 'Спрегнете "avere" за "io" (аз):',
        correctAnswer: 'ho',
        explanation: 'Формата на "avere" за "io" е "ho" — аз имам. Буквата "h" не се произнася.',
      },
      {
        id: 'a1_essere_avere_ex3',
        type: 'choose-correct',
        question: 'Maria ___ 30 anni.',
        questionBG: 'Мария е на 30 години. Кой глагол е правилен?',
        options: ['è', 'ha', 'sono', 'hanno'],
        correctAnswer: 'ha',
        explanation: 'За възраст в италианския се използва "avere" (имам), не "essere" (съм): Maria ha 30 anni.',
      },
      {
        id: 'a1_essere_avere_ex4',
        type: 'conjugation',
        question: 'Essere: loro ___',
        questionBG: 'Спрегнете "essere" за "loro" (те):',
        correctAnswer: 'sono',
        explanation: 'Формата на "essere" за "loro" е "sono" — те са. Внимание: "sono" е и за "io" (аз съм).',
      },
      {
        id: 'a1_essere_avere_ex5',
        type: 'fill-blank',
        question: 'Voi ___ italiani?',
        questionBG: 'Попълнете: "Вие италианци ли сте?"',
        correctAnswer: 'siete',
        explanation: 'За "voi" формата на "essere" е "siete" — вие сте.',
      },
      {
        id: 'a1_essere_avere_ex6',
        type: 'choose-correct',
        question: 'Noi ___ due gatti.',
        questionBG: 'Ние имаме две котки. Кой глагол е правилен?',
        options: ['siamo', 'abbiamo', 'avete', 'hanno'],
        correctAnswer: 'abbiamo',
        explanation: 'За притежание използваме "avere". Формата за "noi" е "abbiamo" — ние имаме.',
      },
    ],
  },

  // ============================================
  // 4. Present tense regular verbs — Сегашно време
  // ============================================
  {
    id: 'a1_presente',
    titleBG: 'Сегашно време — правилни глаголи',
    titleIT: 'Presente regolare',
    level: 'A1',
    explanationBG: `Италианските глаголи се делят на 3 групи (coniugazioni) според окончанието на инфинитива:

1-ва група: -ARE (parlare — говоря)
• io parlo
• tu parli
• lui/lei parla
• noi parliamo
• voi parlate
• loro parlano

2-ра група: -ERE (scrivere — пиша)
• io scrivo
• tu scrivi
• lui/lei scrive
• noi scriviamo
• voi scrivete
• loro scrivono

3-та група: -IRE (dormire — спя)
• io dormo
• tu dormi
• lui/lei dorme
• noi dormiamo
• voi dormite
• loro dormono

Забележка: Някои глаголи от 3-та група добавят -isc- между корена и окончанието:
capire (разбирам): capisco, capisci, capisce, capiamo, capite, capiscono

Как да запомним окончанията:
-ARE:  -o, -i, -a, -iamo, -ate, -ano
-ERE:  -o, -i, -e, -iamo, -ete, -ono
-IRE:  -o, -i, -e, -iamo, -ite, -ono

Забележете, че формите за "io" (-o) и "noi" (-iamo) са еднакви за трите групи!`,
    examples: [
      {
        it: 'Io parlo italiano.',
        bg: 'Аз говоря италиански.',
        phonetic: 'Ио парло италиано.',
      },
      {
        it: 'Tu scrivi una lettera.',
        bg: 'Ти пишеш писмо.',
        phonetic: 'Ту скриви уна летера.',
      },
      {
        it: 'Noi dormiamo fino a tardi.',
        bg: 'Ние спим до късно.',
        phonetic: 'Ной дормиамо фино а тарди.',
      },
      {
        it: 'Loro mangiano la pizza.',
        bg: 'Те ядат пица.',
        phonetic: 'Лоро манджано ла пица.',
      },
      {
        it: 'Lei capisce tutto.',
        bg: 'Тя разбира всичко.',
        phonetic: 'Лей каписше туто.',
      },
    ],
    exercises: [
      {
        id: 'a1_presente_ex1',
        type: 'conjugation',
        question: 'Parlare: tu ___',
        questionBG: 'Спрегнете "parlare" (говоря) за "tu" (ти):',
        correctAnswer: 'parli',
        explanation: 'За глаголи на -are, окончанието за "tu" е -i: parlare → parli.',
      },
      {
        id: 'a1_presente_ex2',
        type: 'fill-blank',
        question: 'Marco ___ un libro ogni sera. (leggere)',
        questionBG: 'Марко чете книга всяка вечер. Попълнете с правилната форма на "leggere" (чета).',
        correctAnswer: 'legge',
        explanation: 'За глаголи на -ere, окончанието за "lui/lei" е -e: leggere → legge.',
      },
      {
        id: 'a1_presente_ex3',
        type: 'conjugation',
        question: 'Dormire: noi ___',
        questionBG: 'Спрегнете "dormire" (спя) за "noi" (ние):',
        correctAnswer: 'dormiamo',
        explanation: 'За всички групи глаголи, окончанието за "noi" е -iamo: dormire → dormiamo.',
      },
      {
        id: 'a1_presente_ex4',
        type: 'choose-correct',
        question: 'Loro ___ in Italia. (abitare)',
        questionBG: 'Те живеят в Италия. Коя е правилната форма?',
        options: ['abito', 'abita', 'abitano', 'abitate'],
        correctAnswer: 'abitano',
        explanation: 'За глаголи на -are, окончанието за "loro" е -ano: abitare → abitano.',
      },
      {
        id: 'a1_presente_ex5',
        type: 'fill-blank',
        question: 'Voi ___ il giornale? (leggere)',
        questionBG: 'Вие четете ли вестника? Попълнете с правилната форма на "leggere".',
        correctAnswer: 'leggete',
        explanation: 'За глаголи на -ere, окончанието за "voi" е -ete: leggere → leggete.',
      },
      {
        id: 'a1_presente_ex6',
        type: 'conjugation',
        question: 'Capire: io ___',
        questionBG: 'Спрегнете "capire" (разбирам) за "io" (аз):',
        correctAnswer: 'capisco',
        explanation: '"Capire" е глагол на -ire с добавяне на -isc-: io capisco. Тези глаголи трябва да се запомнят.',
      },
    ],
  },
];
