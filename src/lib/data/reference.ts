import type { FalseFriend, UsefulPhrase } from '../types';

export const falseFriends: FalseFriend[] = [
  {
    italian: 'camera',
    meaningIT: 'стая',
    looksLike: 'камера',
    actualMeaningBG: 'Означава „стая", а не „камера" (камера на италиански е macchina fotografica)',
  },
  {
    italian: 'burro',
    meaningIT: 'масло',
    looksLike: 'магаре (бъро)',
    actualMeaningBG: 'Означава „масло", а не „магаре" (магаре на италиански е asino)',
  },
  {
    italian: 'caldo',
    meaningIT: 'горещо',
    looksLike: 'студено (калдо)',
    actualMeaningBG: 'Означава „горещо", а не „студено" (студено на италиански е freddo)',
  },
  {
    italian: 'firma',
    meaningIT: 'подпис',
    looksLike: 'фирма',
    actualMeaningBG: 'Означава „подпис", а не „фирма" (фирма на италиански е azienda/ditta)',
  },
  {
    italian: 'gomma',
    meaningIT: 'гума / гумичка',
    looksLike: 'гума (идентично)',
    actualMeaningBG: 'Означава и „гумичка за триене", не само автомобилна гума',
  },
  {
    italian: 'tempo',
    meaningIT: 'време / темпо',
    looksLike: 'темпо',
    actualMeaningBG: 'Означава „време" (и метеорологично, и като продължителност), не само музикално темпо',
  },
  {
    italian: 'lettera',
    meaningIT: 'писмо / буква',
    looksLike: 'летера',
    actualMeaningBG: 'Означава „писмо" или „буква", а не нещо свързано с летене',
  },
  {
    italian: 'confetti',
    meaningIT: 'бонбони (захарни бадеми)',
    looksLike: 'конфети',
    actualMeaningBG: 'Означава „захарни бадеми", а не „конфети" (конфети на италиански е coriandoli)',
  },
  {
    italian: 'magazzino',
    meaningIT: 'склад',
    looksLike: 'магазин',
    actualMeaningBG: 'Означава „склад", а не „магазин" (магазин на италиански е negozio)',
  },
  {
    italian: 'casa',
    meaningIT: 'къща / дом',
    looksLike: 'каса',
    actualMeaningBG: 'Означава „къща/дом", а не „каса" (каса на италиански е cassa)',
  },
  {
    italian: 'direzione',
    meaningIT: 'посока / ръководство',
    looksLike: 'дирекция',
    actualMeaningBG: 'Означава „посока" или „ръководство", по-широко от българското „дирекция"',
  },
  {
    italian: 'lista',
    meaningIT: 'списък',
    looksLike: 'листа',
    actualMeaningBG: 'Означава „списък", а не „листа от дърво" (лист на италиански е foglia)',
  },
  {
    italian: 'pasta',
    meaningIT: 'тесто / макарони',
    looksLike: 'паста',
    actualMeaningBG: 'Означава „тесто" или „макарони", по-широко от „паста за зъби" (dentifricio)',
  },
  {
    italian: 'sale',
    meaningIT: 'сол',
    looksLike: 'сале',
    actualMeaningBG: 'Означава „сол", а не „голяма зала" (зала на италиански е sala)',
  },
  {
    italian: 'notte',
    meaningIT: 'нощ',
    looksLike: 'нота',
    actualMeaningBG: 'Означава „нощ", а не „нота" (нота на италиански е nota)',
  },
];

export const usefulPhrases: UsefulPhrase[] = [
  // 1. Ежедневни фрази (Daily)
  {
    situation: 'Ежедневни фрази',
    phrases: [
      { it: 'Buongiorno!', bg: 'Добро утро! / Добър ден!', phonetic: 'Буонджорно!' },
      { it: 'Buonasera!', bg: 'Добър вечер!', phonetic: 'Буонасера!' },
      { it: 'Buonanotte!', bg: 'Лека нощ!', phonetic: 'Буонаноте!' },
      { it: 'Come stai?', bg: 'Как си?', phonetic: 'Коме стай?' },
      { it: 'Sto bene, grazie.', bg: 'Добре съм, благодаря.', phonetic: 'Сто бене, грацие.' },
      { it: 'Per favore.', bg: 'Моля.', phonetic: 'Пер фаворе.' },
      { it: 'Grazie mille!', bg: 'Много благодаря!', phonetic: 'Грацие миле!' },
      { it: 'Mi scusi.', bg: 'Извинете.', phonetic: 'Ми скузи.' },
    ],
  },
  // 2. В ресторанта (Restaurant)
  {
    situation: 'В ресторанта',
    phrases: [
      { it: 'Un tavolo per due, per favore.', bg: 'Маса за двама, моля.', phonetic: 'Ун таволо пер дуе, пер фаворе.' },
      { it: 'Il menù, per favore.', bg: 'Менюто, моля.', phonetic: 'Ил меню, пер фаворе.' },
      { it: 'Vorrei ordinare.', bg: 'Бих искал/а да поръчам.', phonetic: 'Ворей ординаре.' },
      { it: 'Il conto, per favore.', bg: 'Сметката, моля.', phonetic: 'Ил конто, пер фаворе.' },
      { it: 'Che cosa mi consiglia?', bg: 'Какво ми препоръчвате?', phonetic: 'Ке коза ми консиля?' },
      { it: 'Sono allergico/a a...', bg: 'Алергичен/на съм към...', phonetic: 'Соно алерджико/а а...' },
      { it: 'Era delizioso!', bg: 'Беше вкусно!', phonetic: 'Ера делициозо!' },
    ],
  },
  // 3. Пътуване (Travel)
  {
    situation: 'Пътуване',
    phrases: [
      { it: 'Dov\'è la stazione?', bg: 'Къде е гарата?', phonetic: 'Дове ла стационе?' },
      { it: 'Un biglietto per Roma, per favore.', bg: 'Един билет за Рим, моля.', phonetic: 'Ун билието пер Рома, пер фаворе.' },
      { it: 'A che ora parte il treno?', bg: 'В колко часа тръгва влакът?', phonetic: 'А ке ора парте ил трено?' },
      { it: 'Quanto costa?', bg: 'Колко струва?', phonetic: 'Куанто коста?' },
      { it: 'Mi sono perso/a.', bg: 'Загубих се.', phonetic: 'Ми соно персо/а.' },
      { it: 'Può mostrarmi sulla mappa?', bg: 'Можете ли да ми покажете на картата?', phonetic: 'Пуо мострарми сула мапа?' },
      { it: 'Vorrei prenotare una camera.', bg: 'Бих искал/а да резервирам стая.', phonetic: 'Ворей пренотаре уна камера.' },
    ],
  },
  // 4. Спешни случаи (Emergencies)
  {
    situation: 'Спешни случаи',
    phrases: [
      { it: 'Aiuto!', bg: 'Помощ!', phonetic: 'Аюто!' },
      { it: 'Chiamate la polizia!', bg: 'Обадете се на полицията!', phonetic: 'Кямате ла полиция!' },
      { it: 'Ho bisogno di un medico.', bg: 'Имам нужда от лекар.', phonetic: 'О бизоньо ди ун медико.' },
      { it: 'Chiamate un\'ambulanza!', bg: 'Извикайте линейка!', phonetic: 'Кямате ун\'амбуланца!' },
      { it: 'C\'è un incendio!', bg: 'Има пожар!', phonetic: 'Че ун инчендио!' },
      { it: 'Mi hanno rubato il portafoglio.', bg: 'Откраднаха ми портфейла.', phonetic: 'Ми ано рубато ил портафолио.' },
    ],
  },
  // 5. На работа (Work)
  {
    situation: 'На работа',
    phrases: [
      { it: 'Sono qui per un colloquio.', bg: 'Тук съм за интервю.', phonetic: 'Соно куи пер ун колоквио.' },
      { it: 'Qual è il suo orario di lavoro?', bg: 'Какво е работното ви време?', phonetic: 'Куал е ил суо орарио ди лаворо?' },
      { it: 'Ho una riunione alle dieci.', bg: 'Имам среща в десет часа.', phonetic: 'О уна риуньоне але диечи.' },
      { it: 'Posso avere un giorno libero?', bg: 'Мога ли да получа почивен ден?', phonetic: 'Посо авере ун джорно либеро?' },
      { it: 'Le mando il documento via email.', bg: 'Ще ви изпратя документа по имейл.', phonetic: 'Ле мандо ил документо виа имейл.' },
      { it: 'Dove posso trovare la stampante?', bg: 'Къде мога да намеря принтера?', phonetic: 'Дове посо троваре ла стампанте?' },
    ],
  },
  // 6. Пазаруване (Shopping)
  {
    situation: 'Пазаруване',
    phrases: [
      { it: 'Quanto costa questo?', bg: 'Колко струва това?', phonetic: 'Куанто коста куесто?' },
      { it: 'Posso provarlo?', bg: 'Мога ли да го пробвам?', phonetic: 'Посо проварло?' },
      { it: 'Avete una taglia più grande?', bg: 'Имате ли по-голям размер?', phonetic: 'Авете уна таля пю гранде?' },
      { it: 'Accettate carte di credito?', bg: 'Приемате ли кредитни карти?', phonetic: 'Ачетате карте ди кредито?' },
      { it: 'È troppo caro.', bg: 'Прекалено скъпо е.', phonetic: 'Е тропо каро.' },
      { it: 'Vorrei restituire questo.', bg: 'Бих искал/а да върна това.', phonetic: 'Ворей рестетуире куесто.' },
      { it: 'Dov\'è il camerino?', bg: 'Къде е пробната?', phonetic: 'Дове ил камерино?' },
    ],
  },
  // 7. Здраве (Health)
  {
    situation: 'Здраве',
    phrases: [
      { it: 'Non mi sento bene.', bg: 'Не се чувствам добре.', phonetic: 'Нон ми сенто бене.' },
      { it: 'Mi fa male la testa.', bg: 'Боли ме главата.', phonetic: 'Ми фа мале ла теста.' },
      { it: 'Ho la febbre.', bg: 'Имам температура.', phonetic: 'О ла фебре.' },
      { it: 'Dov\'è la farmacia più vicina?', bg: 'Къде е най-близката аптека?', phonetic: 'Дове ла фармачия пю вичина?' },
      { it: 'Ho bisogno di una ricetta medica.', bg: 'Имам нужда от рецепта.', phonetic: 'О бизоньо ди уна ричета медика.' },
      { it: 'Sono incinta.', bg: 'Бременна съм.', phonetic: 'Соно инчинта.' },
      { it: 'Prendo questa medicina.', bg: 'Взимам това лекарство.', phonetic: 'Прендо куеста медичина.' },
    ],
  },
  // 8. Социални ситуации (Social)
  {
    situation: 'Социални ситуации',
    phrases: [
      { it: 'Piacere di conoscerti!', bg: 'Приятно ми е да се запознаем!', phonetic: 'Пячере ди коношерти!' },
      { it: 'Come ti chiami?', bg: 'Как се казваш?', phonetic: 'Коме ти кями?' },
      { it: 'Mi chiamo...', bg: 'Казвам се...', phonetic: 'Ми кямо...' },
      { it: 'Di dove sei?', bg: 'Откъде си?', phonetic: 'Ди дове сей?' },
      { it: 'Sono bulgaro/a.', bg: 'Аз съм българин/българка.', phonetic: 'Соно булгаро/а.' },
      { it: 'Vuoi uscire stasera?', bg: 'Искаш ли да излезем тази вечер?', phonetic: 'Вуой ушире стасера?' },
      { it: 'Ci vediamo domani!', bg: 'Ще се видим утре!', phonetic: 'Чи ведямо домани!' },
      { it: 'È stato un piacere!', bg: 'Беше ми приятно!', phonetic: 'Е стато ун пячере!' },
    ],
  },
];

export const pronunciationRules: {
  rule: string;
  italian: string;
  cyrillic: string;
  example: string;
}[] = [
  {
    rule: 'C пред E или I се чете като „ч"',
    italian: 'ce, ci',
    cyrillic: 'че, чи',
    example: 'cena (чена) - вечеря',
  },
  {
    rule: 'C пред A, O, U се чете като „к"',
    italian: 'ca, co, cu',
    cyrillic: 'ка, ко, ку',
    example: 'casa (каза) - къща',
  },
  {
    rule: 'CH се чете като „к" (пред E, I)',
    italian: 'che, chi',
    cyrillic: 'ке, ки',
    example: 'chiave (кяве) - ключ',
  },
  {
    rule: 'G пред E или I се чете като „дж"',
    italian: 'ge, gi',
    cyrillic: 'дже, джи',
    example: 'gelato (джелато) - сладолед',
  },
  {
    rule: 'G пред A, O, U се чете като „г"',
    italian: 'ga, go, gu',
    cyrillic: 'га, го, гу',
    example: 'gatto (гато) - котка',
  },
  {
    rule: 'GH се чете като „г" (пред E, I)',
    italian: 'ghe, ghi',
    cyrillic: 'ге, ги',
    example: 'spaghetti (спагети) - спагети',
  },
  {
    rule: 'GN се чете като „нь"',
    italian: 'gn',
    cyrillic: 'нь',
    example: 'gnocchi (ньоки) - ньоки',
  },
  {
    rule: 'GL пред I се чете като „ль"',
    italian: 'gli',
    cyrillic: 'льи',
    example: 'famiglia (фамиля) - семейство',
  },
  {
    rule: 'SC пред E или I се чете като „ш"',
    italian: 'sce, sci',
    cyrillic: 'ше, ши',
    example: 'pesce (пеше) - риба',
  },
  {
    rule: 'Двойните съгласни се произнасят по-дълго',
    italian: 'tt, ll, ss, rr, ...',
    cyrillic: 'тт, лл, сс, рр',
    example: 'pizza (пицца) - пица',
  },
  {
    rule: 'H е винаги нямо (не се произнася)',
    italian: 'h',
    cyrillic: '(няма звук)',
    example: 'hotel (отел) - хотел',
  },
  {
    rule: 'Z се чете като „ц" или „дз"',
    italian: 'z, zz',
    cyrillic: 'ц / дз',
    example: 'pizza (пицца) - пица, zero (дзеро) - нула',
  },
];
