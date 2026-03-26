import { GrammarLesson } from '../types';

export const a2Grammar: GrammarLesson[] = [
  {
    id: 'a2_passato',
    titleBG: 'Минало свършено време (Passato Prossimo)',
    titleIT: 'Passato Prossimo',
    level: 'A2',
    explanationBG: `Passato Prossimo е най-използваното минало време в италианския разговорен език. То е подобно на българското минало свършено време ("направих", "ходих").

Образува се с: помощен глагол (avere или essere) в сегашно време + причастие минало (participio passato).

Participio passato се образува така:
• -are → -ato (parlare → parlato)
• -ere → -uto (avere → avuto)
• -ire → -ito (dormire → dormito)

С avere: Ho mangiato la pizza. (Ядох пица.)
С essere: Sono andato a Roma. (Отидох в Рим.)

ВАЖНО: С essere причастието се съгласува по род и число!
• Lui è andato / Lei è andata
• Noi siamo andati / Noi siamo andate

Кога се използва essere? При глаголи за движение (andare, venire, partire, arrivare), промяна на състояние (nascere, morire, diventare) и възвратни глаголи.`,
    examples: [
      { it: 'Ho mangiato una pizza margherita.', bg: 'Ядох една пица маргарита.', phonetic: 'о манджато уна пица маргерита' },
      { it: 'Sono andato al cinema ieri sera.', bg: 'Отидох на кино снощи.', phonetic: 'соно андато ал чинема йери сера' },
      { it: 'Hai comprato il pane?', bg: 'Купи ли хляб?', phonetic: 'ай компрато ил пане' },
      { it: 'Maria è arrivata stamattina.', bg: 'Мария пристигна тази сутрин.', phonetic: 'мариа е аривата стаматина' },
      { it: 'Abbiamo lavorato tutto il giorno.', bg: 'Работихме цял ден.', phonetic: 'абиамо лаворато тутто ил джорно' },
    ],
    exercises: [
      { id: 'a2_passato_1', type: 'choose-correct', question: 'Ieri ___ una bella passeggiata.', questionBG: 'Вчера направихме хубава разходка.', options: ['abbiamo fatto', 'siamo fatto', 'abbiamo fare', 'facciamo'], correctAnswer: 'abbiamo fatto', explanation: '"Fare" използва "avere" като помощен глагол.' },
      { id: 'a2_passato_2', type: 'fill-blank', question: 'Lei ___ a casa alle 8. (tornare)', questionBG: 'Тя се върна вкъщи в 8.', correctAnswer: 'è tornata', explanation: '"Tornare" използва "essere", а причастието се съгласува с подлога — "tornata" за женски род.' },
      { id: 'a2_passato_3', type: 'choose-correct', question: 'Marco ___ il libro.', questionBG: 'Марко прочете книгата.', options: ['ha letto', 'è letto', 'ha leggere', 'hanno letto'], correctAnswer: 'ha letto', explanation: '"Leggere" използва "avere". Причастието на "leggere" е неправилно: "letto".' },
      { id: 'a2_passato_4', type: 'fill-blank', question: 'Noi ___ in Italia l\'anno scorso. (andare)', questionBG: 'Ние отидохме в Италия миналата година.', correctAnswer: 'siamo andati', explanation: '"Andare" е глагол за движение и използва "essere". "Andati" за множествено число.' },
      { id: 'a2_passato_5', type: 'choose-correct', question: 'I ragazzi ___ tutta la torta.', questionBG: 'Момчетата изядоха цялата торта.', options: ['hanno mangiato', 'sono mangiati', 'ha mangiato', 'mangiato hanno'], correctAnswer: 'hanno mangiato', explanation: '"Mangiare" използва "avere". Множествено число — "hanno".' },
      { id: 'a2_passato_6', type: 'fill-blank', question: 'Tu ___ il film? (vedere)', questionBG: 'Ти видя ли филма?', correctAnswer: 'hai visto', explanation: '"Vedere" използва "avere". Причастието е неправилно: "visto".' },
    ],
  },
  {
    id: 'a2_preposizioni',
    titleBG: 'Предлози (Preposizioni)',
    titleIT: 'Preposizioni',
    level: 'A2',
    explanationBG: `Италианските предлози са много важни и се използват постоянно. Основните са:

• di — на, от (притежание, материал)
• a — на, в, към (посока, място)
• da — от, при (произход, продължителност)
• in — в (място, средство)
• con — с, със
• su — на, върху
• per — за (цел, продължителност)
• tra/fra — между, след

Предлозите se сливат с определителния член:
• di + il = del, di + la = della, di + i = dei
• a + il = al, a + la = alla, a + i = ai
• da + il = dal, da + la = dalla
• in + il = nel, in + la = nella
• su + il = sul, su + la = sulla

Внимание: В българския предлозите не се сливат с членовете, затова тези форми изискват практика!`,
    examples: [
      { it: 'Vado al supermercato.', bg: 'Отивам до супермаркета.', phonetic: 'вадо ал супермеркато' },
      { it: 'Il libro è della professoressa.', bg: 'Книгата е на професорката.', phonetic: 'ил либро е дела професореса' },
      { it: 'Vengo dalla Bulgaria.', bg: 'Идвам от България.', phonetic: 'венго дала булгариа' },
      { it: 'Il gatto è sul tavolo.', bg: 'Котката е на масата.', phonetic: 'ил гатто е сул таволо' },
      { it: 'Lavoro in un ufficio nel centro.', bg: 'Работя в офис в центъра.', phonetic: 'лаворо ин ун уфичо нел чентро' },
    ],
    exercises: [
      { id: 'a2_prep_1', type: 'choose-correct', question: 'Vado ___ cinema stasera.', questionBG: 'Отивам на кино тази вечер.', options: ['al', 'nel', 'dal', 'sul'], correctAnswer: 'al', explanation: '"Andare al cinema" — отивам на кино. a + il = al.' },
      { id: 'a2_prep_2', type: 'fill-blank', question: 'La macchina è ___ garage. (in + il)', questionBG: 'Колата е в гаража.', correctAnswer: 'nel', explanation: 'in + il = nel' },
      { id: 'a2_prep_3', type: 'choose-correct', question: 'Questo regalo è ___ Maria.', questionBG: 'Този подарък е за Мария.', options: ['per', 'da', 'di', 'con'], correctAnswer: 'per', explanation: '"Per" означава "за" когато говорим за предназначение.' },
      { id: 'a2_prep_4', type: 'fill-blank', question: 'Le chiavi sono ___ tavolo. (su + il)', questionBG: 'Ключовете са на масата.', correctAnswer: 'sul', explanation: 'su + il = sul' },
      { id: 'a2_prep_5', type: 'choose-correct', question: 'Torno ___ lavoro alle 18.', questionBG: 'Връщам се от работа в 18.', options: ['dal', 'al', 'nel', 'del'], correctAnswer: 'dal', explanation: '"Tornare da" — връщам се от. da + il = dal.' },
      { id: 'a2_prep_6', type: 'fill-blank', question: 'I fiori sono ___ giardino. (in + il)', questionBG: 'Цветята са в градината.', correctAnswer: 'nel', explanation: 'in + il = nel' },
    ],
  },
  {
    id: 'a2_possessivi',
    titleBG: 'Притежателни и показателни',
    titleIT: 'Possessivi e dimostrativi',
    level: 'A2',
    explanationBG: `Притежателните прилагателни в италианския се съгласуват с притежаваното (не с притежателя, както в английски):

• il mio / la mia / i miei / le mie — мой/моя/мои
• il tuo / la tua / i tuoi / le tue — твой
• il suo / la sua / i suoi / le sue — негов/неин/Ваш (учтиво)
• il nostro / la nostra — наш
• il vostro / la vostra — ваш
• il loro / la loro — техен

ВАЖНО: Пред притежателните винаги стои член (за разлика от български)!
Изключение: членове на семейството в единствено число: mia madre, mio fratello

Показателни:
• questo/questa/questi/queste — този, тази, тези (близо)
• quello/quella/quelli/quelle — онзи, онази, онези (далеч)

"Quello" се променя подобно на определителния член:
quel ragazzo, quell'amico, quello studente`,
    examples: [
      { it: 'Questa è la mia casa.', bg: 'Това е моята къща.', phonetic: 'куеста е ла миа каза' },
      { it: 'I tuoi amici sono simpatici.', bg: 'Твоите приятели са симпатични.', phonetic: 'и туой амичи соно симпатичи' },
      { it: 'Mio fratello vive a Roma.', bg: 'Брат ми живее в Рим.', phonetic: 'мио фрателло виве а рома' },
      { it: 'Quel ristorante è molto buono.', bg: 'Онзи ресторант е много добър.', phonetic: 'куел ристоранте е молто буоно' },
      { it: 'Le nostre vacanze sono finite.', bg: 'Нашите ваканции приключиха.', phonetic: 'ле ностре ваканце соно фините' },
    ],
    exercises: [
      { id: 'a2_poss_1', type: 'choose-correct', question: '___ sorella si chiama Anna.', questionBG: 'Сестра ми се казва Ана. (mia)', options: ['Mia', 'La mia', 'Il mio', 'Mio'], correctAnswer: 'Mia', explanation: 'При членове на семейството в единствено число не се слага член.' },
      { id: 'a2_poss_2', type: 'fill-blank', question: 'Dove sono ___ chiavi? (i tuoi / le tue)', questionBG: 'Къде са твоите ключове?', correctAnswer: 'le tue', explanation: '"Chiavi" е женски род множествено число → le tue.' },
      { id: 'a2_poss_3', type: 'choose-correct', question: '___ libro è molto interessante.', questionBG: 'Тази книга е много интересна.', options: ['Questo', 'Questa', 'Questi', 'Quest\''], correctAnswer: 'Questo', explanation: '"Libro" е мъжки род единствено число → questo.' },
      { id: 'a2_poss_4', type: 'fill-blank', question: '___ è il nostro professore. (Quello/Quello è)', questionBG: 'Онзи е нашият професор.', correctAnswer: 'Quello', explanation: '"Quello" като показателно местоимение.' },
      { id: 'a2_poss_5', type: 'choose-correct', question: 'Mi piace ___ macchina rossa.', questionBG: 'Харесва ми онази червена кола.', options: ['quella', 'questo', 'questa', 'quell\''], correctAnswer: 'quella', explanation: '"Macchina" е женски род → quella.' },
      { id: 'a2_poss_6', type: 'fill-blank', question: 'I ___ genitori vivono in Bulgaria. (miei / mie)', questionBG: 'Родителите ми живеят в България.', correctAnswer: 'miei', explanation: '"Genitori" е мъжки род множествено число → i miei. При множествено число на семейство СЕ слага член.' },
    ],
  },
  // TODO: Add remaining A2 grammar lessons:
  // - Въпросителни думи (Interrogativi)
];
