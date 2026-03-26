import type { Conversation, DialogueNode, DialogueOption } from '../types';

export const a1Conversations: Conversation[] = [
  // ============================================================
  // 1. ORDERING A COFFEE
  // ============================================================
  {
    id: 'a1_conv_coffee',
    title: 'Ordering a coffee',
    titleBG: 'Поръчване на кафе',
    level: 'A1',
    category: 'daily',
    situation: 'Вие сте в италианско кафене и искате да поръчате кафе.',
    npcName: 'Marco',
    npcRole: 'Barista',
    nodes: [
      // --- Node 1: Marco greets ---
      {
        id: 'coffee_1',
        speaker: 'npc',
        textIT: 'Buongiorno! Cosa desidera?',
        textBG: 'Добър ден! Какво желаете?',
        phonetic: 'Буонджорно! Коза дезидера?',
        next: 'coffee_2',
      },
      // --- Node 2: User responds to greeting ---
      {
        id: 'coffee_2',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'coffee_2a',
            textIT: 'Buongiorno! Vorrei un caffè, per favore.',
            textBG: 'Добър ден! Бих искал/а едно кафе, моля.',
            quality: 'perfect',
            feedback: 'Отлично! „Vorrei" е учтивата форма за поръчка — най-естественият избор.',
            leadsTo: 'coffee_3',
          },
          {
            id: 'coffee_2b',
            textIT: 'Buongiorno. Un caffè, per favore.',
            textBG: 'Добър ден. Едно кафе, моля.',
            quality: 'good',
            feedback: 'Добре! Кратко и учтиво, макар „vorrei" да звучи по-елегантно.',
            leadsTo: 'coffee_3',
          },
          {
            id: 'coffee_2c',
            textIT: 'Ehm... caffè... per favore.',
            textBG: 'Ъъм... кафе... моля.',
            quality: 'awkward',
            feedback: 'Разбираемо, но е доста накъсано. Опитайте с пълно изречение следващия път.',
            leadsTo: 'coffee_3_awkward',
          },
          {
            id: 'coffee_2d',
            textIT: 'Dammi un caffè.',
            textBG: 'Дай ми кафе.',
            quality: 'wrong',
            feedback: '„Dammi" е твърде директно и грубо. Използвайте „vorrei" или поне „per favore".',
            leadsTo: 'coffee_3_wrong',
          },
        ],
      },
      // --- Node 3: Marco asks what kind (normal path) ---
      {
        id: 'coffee_3',
        speaker: 'npc',
        textIT: 'Certo! Che tipo di caffè? Espresso, cappuccino, caffè macchiato?',
        textBG: 'Разбира се! Какъв вид кафе? Еспресо, капучино, кафе макиато?',
        phonetic: 'Черто! Ке типо ди кафè? Еспресо, капучино, кафè макиато?',
        next: 'coffee_4',
      },
      // --- Node 3 awkward: Marco helps ---
      {
        id: 'coffee_3_awkward',
        speaker: 'npc',
        textIT: 'Va bene! Vuole un espresso, un cappuccino...?',
        textBG: 'Добре! Искате еспресо, капучино...?',
        phonetic: 'Ва бене! Вуоле ун еспресо, ун капучино...?',
        next: 'coffee_4',
      },
      // --- Node 3 wrong: Marco is taken aback ---
      {
        id: 'coffee_3_wrong',
        speaker: 'npc',
        textIT: 'Ehm... sì. Che caffè vuole?',
        textBG: 'Ъъм... да. Какво кафе искате?',
        phonetic: 'Еем... си. Ке кафè вуоле?',
        next: 'coffee_4',
      },
      // --- Node 4: User chooses type ---
      {
        id: 'coffee_4',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'coffee_4a',
            textIT: 'Un cappuccino, per favore.',
            textBG: 'Едно капучино, моля.',
            quality: 'perfect',
            feedback: 'Перфектно! Кратко, учтиво и ясно.',
            leadsTo: 'coffee_5',
          },
          {
            id: 'coffee_4b',
            textIT: 'Vorrei un espresso.',
            textBG: 'Бих искал/а еспресо.',
            quality: 'good',
            feedback: 'Много добре! „Vorrei" е отличен избор.',
            leadsTo: 'coffee_5',
          },
          {
            id: 'coffee_4c',
            textIT: 'Non lo so... Cosa mi consiglia?',
            textBG: 'Не знам... Какво ми препоръчвате?',
            quality: 'good',
            feedback: 'Интересен ход! „Cosa mi consiglia?" е полезен израз за всяка ситуация.',
            leadsTo: 'coffee_5_recommend',
          },
          {
            id: 'coffee_4d',
            textIT: 'Voglio il caffè grande con latte.',
            textBG: 'Искам голямо кафе с мляко.',
            quality: 'awkward',
            feedback: '„Voglio" е твърде директно. В Италия няма „кафе гранде" — по-добре кажете „caffè macchiato".',
            leadsTo: 'coffee_5_awkward',
          },
        ],
      },
      // --- Node 5: Marco offers size/extras (normal) ---
      {
        id: 'coffee_5',
        speaker: 'npc',
        textIT: 'Benissimo! Vuole anche qualcosa da mangiare? Abbiamo cornetti freschi.',
        textBG: 'Чудесно! Искате ли и нещо за ядене? Имаме пресни кроасани.',
        phonetic: 'Бенисимо! Вуоле анке куалкоза да манджаре? Абиамо корнети фрески.',
        next: 'coffee_6',
      },
      // --- Node 5 recommend ---
      {
        id: 'coffee_5_recommend',
        speaker: 'npc',
        textIT: 'Le consiglio il nostro cappuccino! È molto buono. Vuole anche un cornetto?',
        textBG: 'Препоръчвам Ви нашето капучино! Много е хубаво. Искате ли и кроасан?',
        phonetic: 'Ле консильо ил ностро капучино! È молто буоно. Вуоле анке ун корнето?',
        next: 'coffee_6',
      },
      // --- Node 5 awkward ---
      {
        id: 'coffee_5_awkward',
        speaker: 'npc',
        textIT: 'Ah, forse vuole un caffè macchiato? Con un po\' di latte. Va bene?',
        textBG: 'А, може би искате кафе макиато? С малко мляко. Добре ли е?',
        phonetic: 'А, форсе вуоле ун кафè макиато? Кон ун по ди лате. Ва бене?',
        next: 'coffee_6',
      },
      // --- Node 6: User responds about food ---
      {
        id: 'coffee_6',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'coffee_6a',
            textIT: 'Sì, un cornetto alla crema, grazie!',
            textBG: 'Да, един кроасан с крем, благодаря!',
            quality: 'perfect',
            feedback: 'Браво! Перфектна поръчка с конкретен вкус и благодарност.',
            leadsTo: 'coffee_7',
          },
          {
            id: 'coffee_6b',
            textIT: 'No, grazie. Solo il caffè.',
            textBG: 'Не, благодаря. Само кафето.',
            quality: 'good',
            feedback: 'Добре! Учтив отказ с „grazie".',
            leadsTo: 'coffee_7',
          },
          {
            id: 'coffee_6c',
            textIT: 'Hmm... sì, va bene.',
            textBG: 'Хмм... да, добре.',
            quality: 'awkward',
            feedback: 'Разбираемо, но е неясно какво точно искате. Бъдете по-конкретни.',
            leadsTo: 'coffee_7',
          },
        ],
      },
      // --- Node 7: Marco gives total ---
      {
        id: 'coffee_7',
        speaker: 'npc',
        textIT: 'Perfetto! Sono due euro e cinquanta. Paga alla cassa, per favore.',
        textBG: 'Перфектно! Два евро и петдесет. Платете на касата, моля.',
        phonetic: 'Перфето! Соно дуе еуро е чинкуанта. Пага ала каса, пер фаворе.',
        next: 'coffee_8',
      },
      // --- Node 8: User says goodbye ---
      {
        id: 'coffee_8',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'coffee_8a',
            textIT: 'Grazie mille! Buona giornata!',
            textBG: 'Благодаря много! Хубав ден!',
            quality: 'perfect',
            feedback: 'Отлично! „Buona giornata" е идеален начин да се сбогувате.',
            leadsTo: 'coffee_end',
          },
          {
            id: 'coffee_8b',
            textIT: 'Grazie! Arrivederci!',
            textBG: 'Благодаря! Довиждане!',
            quality: 'good',
            feedback: 'Добре! Класическо сбогуване.',
            leadsTo: 'coffee_end',
          },
          {
            id: 'coffee_8c',
            textIT: 'Ok, ciao.',
            textBG: 'Ок, чао.',
            quality: 'awkward',
            feedback: '„Ciao" е неформално. С непознат барист е по-добре „arrivederci".',
            leadsTo: 'coffee_end',
          },
        ],
      },
      // --- End node ---
      {
        id: 'coffee_end',
        speaker: 'npc',
        textIT: 'Grazie a Lei! Arrivederci!',
        textBG: 'Благодаря на Вас! Довиждане!',
        phonetic: 'Грацие а Лей! Ариведерчи!',
      },
    ],
    keyPhrases: [
      { it: 'Vorrei un caffè, per favore.', bg: 'Бих искал/а едно кафе, моля.', phonetic: 'Ворей ун кафè, пер фаворе.' },
      { it: 'Cosa desidera?', bg: 'Какво желаете?', phonetic: 'Коза дезидера?' },
      { it: 'Vuole anche qualcosa da mangiare?', bg: 'Искате ли и нещо за ядене?', phonetic: 'Вуоле анке куалкоза да манджаре?' },
      { it: 'Paga alla cassa.', bg: 'Платете на касата.', phonetic: 'Пага ала каса.' },
      { it: 'Buona giornata!', bg: 'Хубав ден!', phonetic: 'Буона джорната!' },
    ],
  },

  // ============================================================
  // 2. AT THE HOTEL RECEPTION
  // ============================================================
  {
    id: 'a1_conv_hotel',
    title: 'At the hotel reception',
    titleBG: 'На рецепцията в хотел',
    level: 'A1',
    category: 'daily',
    situation: 'Пристигате в хотел в Италия и трябва да се настаните.',
    npcName: 'Giulia',
    npcRole: 'Receptionist',
    nodes: [
      // --- Node 1: Giulia greets ---
      {
        id: 'hotel_1',
        speaker: 'npc',
        textIT: 'Buonasera! Benvenuto al nostro hotel. Ha una prenotazione?',
        textBG: 'Добър вечер! Добре дошли в нашия хотел. Имате ли резервация?',
        phonetic: 'Буонасера! Бенвенуто ал ностро отел. А уна пренотационе?',
        next: 'hotel_2',
      },
      // --- Node 2: User confirms reservation ---
      {
        id: 'hotel_2',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'hotel_2a',
            textIT: 'Buonasera! Sì, ho una prenotazione a nome Petrov.',
            textBG: 'Добър вечер! Да, имам резервация на име Петров.',
            quality: 'perfect',
            feedback: 'Отлично! Поздравявате, потвърждавате и давате името — всичко необходимо.',
            leadsTo: 'hotel_3',
          },
          {
            id: 'hotel_2b',
            textIT: 'Sì, ho prenotato. Il mio nome è Petrov.',
            textBG: 'Да, резервирах. Моето име е Петров.',
            quality: 'good',
            feedback: 'Добре! Ясна информация. Поздрав в началото би било по-учтиво.',
            leadsTo: 'hotel_3',
          },
          {
            id: 'hotel_2c',
            textIT: 'Ehm... prenotazione... sì. Petrov.',
            textBG: 'Ъъм... резервация... да. Петров.',
            quality: 'awkward',
            feedback: 'Разбираемо, но опитайте да кажете пълно изречение.',
            leadsTo: 'hotel_3_awkward',
          },
          {
            id: 'hotel_2d',
            textIT: 'No, non ho prenotazione. Voglio una camera.',
            textBG: 'Не, нямам резервация. Искам стая.',
            quality: 'wrong',
            feedback: 'Ситуацията предполага, че имате резервация. „Voglio" е грубо — кажете „vorrei".',
            leadsTo: 'hotel_3_wrong',
          },
        ],
      },
      // --- Node 3: Giulia finds reservation ---
      {
        id: 'hotel_3',
        speaker: 'npc',
        textIT: 'Perfetto, signor Petrov! Ho trovato la Sua prenotazione. Una camera doppia per tre notti, giusto?',
        textBG: 'Перфектно, господин Петров! Намерих Вашата резервация. Двойна стая за три нощи, нали?',
        phonetic: 'Перфето, синьор Петров! О тровато ла Суа пренотационе. Уна камера допиа пер тре ноти, джусто?',
        next: 'hotel_4',
      },
      // --- Node 3 awkward ---
      {
        id: 'hotel_3_awkward',
        speaker: 'npc',
        textIT: 'Petrov... sì, ecco! Camera doppia per tre notti. Corretto?',
        textBG: 'Петров... да, ето! Двойна стая за три нощи. Вярно?',
        phonetic: 'Петров... си, еко! Камера допиа пер тре ноти. Корето?',
        next: 'hotel_4',
      },
      // --- Node 3 wrong ---
      {
        id: 'hotel_3_wrong',
        speaker: 'npc',
        textIT: 'Hmm, vediamo... Mi può dire il Suo cognome? Forse abbiamo una camera libera.',
        textBG: 'Хмм, да видим... Може ли да ми кажете фамилията си? Може би имаме свободна стая.',
        phonetic: 'Хмм, ведиамо... Ми пуо дире ил Суо коньоме? Форсе абиамо уна камера либера.',
        next: 'hotel_4',
      },
      // --- Node 4: User confirms details ---
      {
        id: 'hotel_4',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'hotel_4a',
            textIT: 'Sì, esatto! Tre notti, per favore.',
            textBG: 'Да, точно! Три нощи, моля.',
            quality: 'perfect',
            feedback: 'Перфектно! Кратко потвърждение с учтивост.',
            leadsTo: 'hotel_5',
          },
          {
            id: 'hotel_4b',
            textIT: 'Sì, corretto.',
            textBG: 'Да, вярно.',
            quality: 'good',
            feedback: 'Добре! Ясно потвърждение.',
            leadsTo: 'hotel_5',
          },
          {
            id: 'hotel_4c',
            textIT: 'Sì... tre notti... quant\'è?',
            textBG: 'Да... три нощи... колко е?',
            quality: 'awkward',
            feedback: 'Разбираемо, но малко прибързано. Рецепционистката ще ви каже цената по-късно.',
            leadsTo: 'hotel_5',
          },
        ],
      },
      // --- Node 5: Giulia asks for document ---
      {
        id: 'hotel_5',
        speaker: 'npc',
        textIT: 'Benissimo! Mi serve un documento, per favore. Il passaporto o la carta d\'identità.',
        textBG: 'Чудесно! Трябва ми документ, моля. Паспорт или лична карта.',
        phonetic: 'Бенисимо! Ми серве ун документо, пер фаворе. Ил пасапорто о ла карта дидентитà.',
        next: 'hotel_6',
      },
      // --- Node 6: User gives document ---
      {
        id: 'hotel_6',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'hotel_6a',
            textIT: 'Certo, ecco il mio passaporto.',
            textBG: 'Разбира се, ето моя паспорт.',
            quality: 'perfect',
            feedback: 'Отлично! „Ecco" е идеалната дума, когато подавате нещо.',
            leadsTo: 'hotel_7',
          },
          {
            id: 'hotel_6b',
            textIT: 'Sì, un momento... Ecco.',
            textBG: 'Да, един момент... Ето.',
            quality: 'good',
            feedback: 'Добре! Естествен отговор.',
            leadsTo: 'hotel_7',
          },
          {
            id: 'hotel_6c',
            textIT: 'Passaporto? Perché?',
            textBG: 'Паспорт? Защо?',
            quality: 'wrong',
            feedback: 'В Италия хотелите са задължени да регистрират гостите. Това е стандартно.',
            leadsTo: 'hotel_7_wrong',
          },
        ],
      },
      // --- Node 7: Giulia gives room info ---
      {
        id: 'hotel_7',
        speaker: 'npc',
        textIT: 'Grazie! La Sua camera è la numero trentadue, al terzo piano. Ecco la chiave. La colazione è dalle sette alle dieci.',
        textBG: 'Благодаря! Вашата стая е номер тридесет и две, на третия етаж. Ето ключа. Закуската е от седем до десет.',
        phonetic: 'Грацие! Ла Суа камера è ла нумеро трентадуе, ал терцо пиано. Еко ла киаве. Ла колационе è дале сете але диечи.',
        next: 'hotel_8',
      },
      // --- Node 7 wrong ---
      {
        id: 'hotel_7_wrong',
        speaker: 'npc',
        textIT: 'È la legge italiana, signore. Devo registrare tutti gli ospiti. Dopo Le do la chiave.',
        textBG: 'Това е италианският закон, господине. Трябва да регистрирам всички гости. После ще Ви дам ключа.',
        phonetic: 'È ла ледже италиана, синьоре. Дево реджистраре тути льи оспити. Допо Ле до ла киаве.',
        next: 'hotel_8_after_wrong',
      },
      // --- Node 8 after wrong ---
      {
        id: 'hotel_8_after_wrong',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'hotel_8aw_a',
            textIT: 'Mi scusi! Ecco il passaporto.',
            textBG: 'Извинете! Ето паспорта.',
            quality: 'perfect',
            feedback: 'Браво! Извинението показва добри обноски.',
            leadsTo: 'hotel_7',
          },
          {
            id: 'hotel_8aw_b',
            textIT: 'Ah, capisco. Ecco.',
            textBG: 'А, разбирам. Ето.',
            quality: 'good',
            feedback: 'Добре! „Capisco" показва разбиране.',
            leadsTo: 'hotel_7',
          },
        ],
      },
      // --- Node 8: User asks about wifi ---
      {
        id: 'hotel_8',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'hotel_8a',
            textIT: 'Grazie! Scusi, c\'è il Wi-Fi? Qual è la password?',
            textBG: 'Благодаря! Извинете, има ли Wi-Fi? Каква е паролата?',
            quality: 'perfect',
            feedback: 'Перфектно! Полезен въпрос, зададен учтиво.',
            leadsTo: 'hotel_9',
          },
          {
            id: 'hotel_8b',
            textIT: 'Grazie! Dov\'è l\'ascensore?',
            textBG: 'Благодаря! Къде е асансьорът?',
            quality: 'good',
            feedback: 'Добре! Практичен въпрос. „Dov\'è" е много полезна конструкция.',
            leadsTo: 'hotel_9_elevator',
          },
          {
            id: 'hotel_8c',
            textIT: 'Va bene, grazie.',
            textBG: 'Добре, благодаря.',
            quality: 'good',
            feedback: 'Добре! Кратко и учтиво.',
            leadsTo: 'hotel_end',
          },
        ],
      },
      // --- Node 9: Giulia gives wifi info ---
      {
        id: 'hotel_9',
        speaker: 'npc',
        textIT: 'Sì, certo! La password del Wi-Fi è sul cartellino nella camera. Buon soggiorno!',
        textBG: 'Да, разбира се! Паролата за Wi-Fi е на картончето в стаята. Приятен престой!',
        phonetic: 'Си, черто! Ла пасуорд дел уай-фай è сул картелино нела камера. Буон соджорно!',
        next: 'hotel_end',
      },
      // --- Node 9 elevator ---
      {
        id: 'hotel_9_elevator',
        speaker: 'npc',
        textIT: 'L\'ascensore è lì a destra. Buon soggiorno, signor Petrov!',
        textBG: 'Асансьорът е ей там вдясно. Приятен престой, господин Петров!',
        phonetic: 'Лашенсоре è ли а дестра. Буон соджорно, синьор Петров!',
        next: 'hotel_end',
      },
      // --- End node ---
      {
        id: 'hotel_end',
        speaker: 'npc',
        textIT: 'Se ha bisogno di qualcosa, non esiti a chiamare la reception. Buona serata!',
        textBG: 'Ако имате нужда от нещо, не се колебайте да се обадите на рецепцията. Хубава вечер!',
        phonetic: 'Се а бизоньо ди куалкоза, нон ézити а киамаре ла речепшън. Буона серата!',
      },
    ],
    keyPhrases: [
      { it: 'Ho una prenotazione a nome...', bg: 'Имам резервация на име...', phonetic: 'О уна пренотационе а номе...' },
      { it: 'Ecco il mio passaporto.', bg: 'Ето моя паспорт.', phonetic: 'Еко ил мио пасапорто.' },
      { it: 'Dov\'è l\'ascensore?', bg: 'Къде е асансьорът?', phonetic: 'Довè лашенсоре?' },
      { it: 'Qual è la password del Wi-Fi?', bg: 'Каква е паролата за Wi-Fi?', phonetic: 'Куал è ла пасуорд дел уай-фай?' },
      { it: 'A che ora è la colazione?', bg: 'В колко часа е закуската?', phonetic: 'А ке ора è ла колационе?' },
    ],
  },

  // ============================================================
  // 3. MEETING A NEIGHBOR
  // ============================================================
  {
    id: 'a1_conv_neighbor',
    title: 'Meeting a neighbor',
    titleBG: 'Запознанство със съсед',
    level: 'A1',
    category: 'social',
    situation: 'Запознавате се с нов съсед в жилищната сграда.',
    npcName: 'Luca',
    npcRole: 'Neighbor',
    nodes: [
      // --- Node 1: Luca greets ---
      {
        id: 'neighbor_1',
        speaker: 'npc',
        textIT: 'Ciao! Sei il nuovo vicino? Io sono Luca. Piacere!',
        textBG: 'Здравей! Ти ли си новият съсед? Аз съм Лука. Приятно ми е!',
        phonetic: 'Чао! Сей ил нуово вичино? Ио соно Лука. Пиачере!',
        next: 'neighbor_2',
      },
      // --- Node 2: User introduces themselves ---
      {
        id: 'neighbor_2',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'neighbor_2a',
            textIT: 'Ciao, Luca! Sì, mi sono trasferito da poco. Mi chiamo Ivan. Piacere mio!',
            textBG: 'Здравей, Лука! Да, наскоро се преместих. Казвам се Иван. Приятно ми е!',
            quality: 'perfect',
            feedback: 'Браво! Пълно и приятелско представяне. „Piacere mio" е чудесен отговор на „piacere".',
            leadsTo: 'neighbor_3',
          },
          {
            id: 'neighbor_2b',
            textIT: 'Ciao! Sì, sono nuovo. Sono Ivan.',
            textBG: 'Здравей! Да, нов съм. Аз съм Иван.',
            quality: 'good',
            feedback: 'Добре! Кратко, но ясно. Можете да добавите „piacere".',
            leadsTo: 'neighbor_3',
          },
          {
            id: 'neighbor_2c',
            textIT: 'Ehm... sì. Ivan. Ciao.',
            textBG: 'Ъъм... да. Иван. Здравей.',
            quality: 'awkward',
            feedback: 'Разбираемо, но звучи доста неуверено. Кажете поне „piacere" при запознанство.',
            leadsTo: 'neighbor_3_awkward',
          },
          {
            id: 'neighbor_2d',
            textIT: 'Buongiorno. Sono il signor Petrov.',
            textBG: 'Добър ден. Аз съм господин Петров.',
            quality: 'wrong',
            feedback: 'Лука говори неформално с „ciao" и „tu". Отговорът Ви е прекалено официален за тази ситуация.',
            leadsTo: 'neighbor_3_formal',
          },
        ],
      },
      // --- Node 3: Luca asks where you're from ---
      {
        id: 'neighbor_3',
        speaker: 'npc',
        textIT: 'Piacere, Ivan! Di dove sei? Non sei italiano, vero?',
        textBG: 'Приятно ми е, Иван! Откъде си? Не си италианец, нали?',
        phonetic: 'Пиачере, Иван! Ди дове сей? Нон сей италиано, веро?',
        next: 'neighbor_4',
      },
      // --- Node 3 awkward ---
      {
        id: 'neighbor_3_awkward',
        speaker: 'npc',
        textIT: 'Ivan, piacere! Non ti preoccupare, il mio italiano è peggio del tuo! Scherzo. Di dove sei?',
        textBG: 'Иван, приятно ми е! Не се притеснявай, моят италиански е по-лош от твоя! Шегувам се. Откъде си?',
        phonetic: 'Иван, пиачере! Нон ти преокупаре, ил мио италиано è педжо дел туо! Скерцо. Ди дове сей?',
        next: 'neighbor_4',
      },
      // --- Node 3 formal ---
      {
        id: 'neighbor_3_formal',
        speaker: 'npc',
        textIT: 'Ah, signor Petrov! Ma qui siamo vicini, diamoci del tu! Di dove sei?',
        textBG: 'А, господин Петров! Ама тук сме съседи, да си говорим на „ти"! Откъде си?',
        phonetic: 'А, синьор Петров! Ма куи сиамо вичини, диамочи дел ту! Ди дове сей?',
        next: 'neighbor_4',
      },
      // --- Node 4: User says where they're from ---
      {
        id: 'neighbor_4',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'neighbor_4a',
            textIT: 'Sono bulgaro, vengo da Sofia. Sono qui per lavoro.',
            textBG: 'Аз съм българин, от София съм. Тук съм заради работа.',
            quality: 'perfect',
            feedback: 'Отлично! Давате пълна информация — произход, град и причина.',
            leadsTo: 'neighbor_5',
          },
          {
            id: 'neighbor_4b',
            textIT: 'Vengo dalla Bulgaria.',
            textBG: 'Идвам от България.',
            quality: 'good',
            feedback: 'Добре! Кратко и ясно. „Dalla" е правилната предложна форма за страни.',
            leadsTo: 'neighbor_5',
          },
          {
            id: 'neighbor_4c',
            textIT: 'Io... Bulgaria. Sono Bulgaria.',
            textBG: 'Аз... България. Аз съм България.',
            quality: 'wrong',
            feedback: '„Sono Bulgaria" означава „аз съм България". Правилно е „sono bulgaro" или „vengo dalla Bulgaria".',
            leadsTo: 'neighbor_5_wrong',
          },
        ],
      },
      // --- Node 5: Luca asks about work ---
      {
        id: 'neighbor_5',
        speaker: 'npc',
        textIT: 'La Bulgaria! Bellissimo paese! E che lavoro fai qui in Italia?',
        textBG: 'България! Прекрасна страна! А каква работа вършиш тук в Италия?',
        phonetic: 'Ла Булгария! Белисимо паезе! Е ке лаворо фай куи ин Италиа?',
        next: 'neighbor_6',
      },
      // --- Node 5 wrong ---
      {
        id: 'neighbor_5_wrong',
        speaker: 'npc',
        textIT: 'Ah, sei bulgaro! Ho capito. E che cosa fai qui?',
        textBG: 'А, българин си! Разбрах. А какво правиш тук?',
        phonetic: 'А, сей булгаро! О капито. Е ке коза фай куи?',
        next: 'neighbor_6',
      },
      // --- Node 6: User talks about work ---
      {
        id: 'neighbor_6',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'neighbor_6a',
            textIT: 'Sono programmatore. Lavoro in un\'azienda qui vicino.',
            textBG: 'Програмист съм. Работя във фирма тук наблизо.',
            quality: 'perfect',
            feedback: 'Перфектно! Ясен отговор с допълнителна информация.',
            leadsTo: 'neighbor_7',
          },
          {
            id: 'neighbor_6b',
            textIT: 'Lavoro come ingegnere.',
            textBG: 'Работя като инженер.',
            quality: 'good',
            feedback: 'Добре! „Lavoro come..." е полезна конструкция за професията.',
            leadsTo: 'neighbor_7',
          },
          {
            id: 'neighbor_6c',
            textIT: 'Studio l\'italiano e cerco lavoro.',
            textBG: 'Уча италиански и търся работа.',
            quality: 'good',
            feedback: 'Добре! Честен и разбираем отговор.',
            leadsTo: 'neighbor_7',
          },
          {
            id: 'neighbor_6d',
            textIT: 'Non parlo bene... lavoro... computer.',
            textBG: 'Не говоря добре... работа... компютър.',
            quality: 'awkward',
            feedback: 'Разбираемо, но опитайте: „Lavoro con il computer" (Работя с компютър).',
            leadsTo: 'neighbor_7_awkward',
          },
        ],
      },
      // --- Node 7: Luca offers help ---
      {
        id: 'neighbor_7',
        speaker: 'npc',
        textIT: 'Che bello! Se hai bisogno di qualcosa, sono al secondo piano, appartamento cinque. Non esitare a bussare!',
        textBG: 'Колко хубаво! Ако имаш нужда от нещо, аз съм на втория етаж, апартамент пет. Не се колебай да почукаш!',
        phonetic: 'Ке бело! Се ай бизоньо ди куалкоза, соно ал секондо пиано, апартаменто чинкуе. Нон езитаре а бусаре!',
        next: 'neighbor_8',
      },
      // --- Node 7 awkward ---
      {
        id: 'neighbor_7_awkward',
        speaker: 'npc',
        textIT: 'Ah, capisco! Tranquillo, il tuo italiano migliorerà! Sono al secondo piano se hai bisogno.',
        textBG: 'А, разбирам! Спокойно, италианският ти ще се подобри! На втория етаж съм, ако имаш нужда.',
        phonetic: 'А, каписко! Транкуило, ил туо италиано мильорерà! Соно ал секондо пиано се ай бизоньо.',
        next: 'neighbor_8',
      },
      // --- Node 8: User says goodbye ---
      {
        id: 'neighbor_8',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'neighbor_8a',
            textIT: 'Grazie mille, Luca! Sei molto gentile. A presto!',
            textBG: 'Много благодаря, Лука! Много си мил. До скоро!',
            quality: 'perfect',
            feedback: 'Отлично! Топло и приятелско сбогуване. „A presto" е идеално за съсед.',
            leadsTo: 'neighbor_end',
          },
          {
            id: 'neighbor_8b',
            textIT: 'Grazie! Ciao, Luca!',
            textBG: 'Благодаря! Чао, Лука!',
            quality: 'good',
            feedback: 'Добре! Кратко и приятелско.',
            leadsTo: 'neighbor_end',
          },
          {
            id: 'neighbor_8c',
            textIT: 'Ok. Arrivederci.',
            textBG: 'Ок. Довиждане.',
            quality: 'awkward',
            feedback: '„Arrivederci" е формално. С приятелски съсед по-добре кажете „ciao" или „a presto".',
            leadsTo: 'neighbor_end',
          },
        ],
      },
      // --- End node ---
      {
        id: 'neighbor_end',
        speaker: 'npc',
        textIT: 'Ciao, Ivan! Benvenuto nel palazzo! A presto!',
        textBG: 'Чао, Иван! Добре дошъл в сградата! До скоро!',
        phonetic: 'Чао, Иван! Бенвенуто нел палацо! А престо!',
      },
    ],
    keyPhrases: [
      { it: 'Mi chiamo Ivan. Piacere!', bg: 'Казвам се Иван. Приятно ми е!', phonetic: 'Ми киамо Иван. Пиачере!' },
      { it: 'Vengo dalla Bulgaria.', bg: 'Идвам от България.', phonetic: 'Венго дала Булгария.' },
      { it: 'Sono qui per lavoro.', bg: 'Тук съм заради работа.', phonetic: 'Соно куи пер лаворо.' },
      { it: 'Che lavoro fai?', bg: 'Каква работа вършиш?', phonetic: 'Ке лаворо фай?' },
      { it: 'A presto!', bg: 'До скоро!', phonetic: 'А престо!' },
    ],
  },

  // ============================================================
  // 4. BUYING A BUS TICKET
  // ============================================================
  {
    id: 'a1_conv_bus',
    title: 'Buying a bus ticket',
    titleBG: 'Купуване на билет за автобус',
    level: 'A1',
    category: 'daily',
    situation: 'Купувате билет за автобус на гарата.',
    npcName: 'Anna',
    npcRole: 'Ticket seller',
    nodes: [
      // --- Node 1: Anna greets ---
      {
        id: 'bus_1',
        speaker: 'npc',
        textIT: 'Buongiorno! Dica pure.',
        textBG: 'Добър ден! Заповядайте.',
        phonetic: 'Буонджорно! Дика пуре.',
        next: 'bus_2',
      },
      // --- Node 2: User asks about ticket ---
      {
        id: 'bus_2',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'bus_2a',
            textIT: 'Buongiorno! Vorrei un biglietto per Firenze, per favore.',
            textBG: 'Добър ден! Бих искал/а билет за Флоренция, моля.',
            quality: 'perfect',
            feedback: 'Перфектно! Пълно, учтиво и ясно. „Biglietto" се произнася „бильето".',
            leadsTo: 'bus_3',
          },
          {
            id: 'bus_2b',
            textIT: 'Un biglietto per Firenze, per favore.',
            textBG: 'Билет за Флоренция, моля.',
            quality: 'good',
            feedback: 'Добре! Кратко и ясно, само липсва поздравът.',
            leadsTo: 'bus_3',
          },
          {
            id: 'bus_2c',
            textIT: 'Ehm... Firenze? Autobus?',
            textBG: 'Ъъм... Флоренция? Автобус?',
            quality: 'awkward',
            feedback: 'Разбираемо, но опитайте пълно изречение: „Vorrei un biglietto per Firenze".',
            leadsTo: 'bus_3_awkward',
          },
          {
            id: 'bus_2d',
            textIT: 'Dammi un biglietto. Firenze.',
            textBG: 'Дай ми билет. Флоренция.',
            quality: 'wrong',
            feedback: '„Dammi" е грубо. Използвайте „vorrei" (бих искал/а) за учтива молба.',
            leadsTo: 'bus_3_wrong',
          },
        ],
      },
      // --- Node 3: Anna asks single/return ---
      {
        id: 'bus_3',
        speaker: 'npc',
        textIT: 'Firenze! Solo andata o andata e ritorno?',
        textBG: 'Флоренция! Само отиване или отиване и връщане?',
        phonetic: 'Фиренце! Соло андата о андата е риторно?',
        next: 'bus_4',
      },
      // --- Node 3 awkward ---
      {
        id: 'bus_3_awkward',
        speaker: 'npc',
        textIT: 'Sì, autobus per Firenze. Vuole solo andata o andata e ritorno?',
        textBG: 'Да, автобус за Флоренция. Искате само отиване или отиване и връщане?',
        phonetic: 'Си, аутобус пер Фиренце. Вуоле соло андата о андата е риторно?',
        next: 'bus_4',
      },
      // --- Node 3 wrong ---
      {
        id: 'bus_3_wrong',
        speaker: 'npc',
        textIT: '...Va bene. Solo andata o andata e ritorno?',
        textBG: '...Добре. Само отиване или отиване и връщане?',
        phonetic: '...Ва бене. Соло андата о андата е риторно?',
        next: 'bus_4',
      },
      // --- Node 4: User chooses ticket type ---
      {
        id: 'bus_4',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'bus_4a',
            textIT: 'Andata e ritorno, per favore.',
            textBG: 'Отиване и връщане, моля.',
            quality: 'perfect',
            feedback: 'Отлично! „Andata e ritorno" — запомнете този израз за пътувания.',
            leadsTo: 'bus_5',
          },
          {
            id: 'bus_4b',
            textIT: 'Solo andata.',
            textBG: 'Само отиване.',
            quality: 'good',
            feedback: 'Добре! Кратко и ясно.',
            leadsTo: 'bus_5_single',
          },
          {
            id: 'bus_4c',
            textIT: 'Non capisco. Che significa "ritorno"?',
            textBG: 'Не разбирам. Какво значи „ritorno"?',
            quality: 'awkward',
            feedback: 'Нищо страшно да питате! „Ritorno" означава „връщане". Полезно е да питате, когато не разбирате.',
            leadsTo: 'bus_5_explain',
          },
        ],
      },
      // --- Node 5: Anna gives price (return) ---
      {
        id: 'bus_5',
        speaker: 'npc',
        textIT: 'Andata e ritorno per Firenze... Sono venticinque euro. A che ora vuole partire?',
        textBG: 'Отиване и връщане за Флоренция... Двадесет и пет евро. В колко часа искате да тръгнете?',
        phonetic: 'Андата е риторно пер Фиренце... Соно вентичинкуе еуро. А ке ора вуоле партире?',
        next: 'bus_6',
      },
      // --- Node 5 single ---
      {
        id: 'bus_5_single',
        speaker: 'npc',
        textIT: 'Solo andata per Firenze... quindici euro. A che ora vuole partire?',
        textBG: 'Само отиване за Флоренция... петнадесет евро. В колко часа искате да тръгнете?',
        phonetic: 'Соло андата пер Фиренце... куиндичи еуро. А ке ора вуоле партире?',
        next: 'bus_6',
      },
      // --- Node 5 explain ---
      {
        id: 'bus_5_explain',
        speaker: 'npc',
        textIT: '„Ritorno" significa „tornare indietro". Solo andata è quindici euro, andata e ritorno è venticinque. Cosa preferisce?',
        textBG: '„Ritorno" означава „връщане обратно". Само отиване е петнадесет евро, отиване и връщане е двадесет и пет. Какво предпочитате?',
        phonetic: '„Риторно" синифика „торнаре индиетро". Соло андата è куиндичи еуро, андата е риторно è вентичинкуе. Коза преферише?',
        next: 'bus_6_after_explain',
      },
      // --- Node 6 after explain ---
      {
        id: 'bus_6_after_explain',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'bus_6ae_a',
            textIT: 'Ah, capisco! Andata e ritorno, allora.',
            textBG: 'А, разбирам! Отиване и връщане тогава.',
            quality: 'perfect',
            feedback: 'Браво! „Capisco" е много полезна дума, а „allora" добавя естественост.',
            leadsTo: 'bus_7',
          },
          {
            id: 'bus_6ae_b',
            textIT: 'Grazie! Solo andata, per favore.',
            textBG: 'Благодаря! Само отиване, моля.',
            quality: 'good',
            feedback: 'Добре! Благодарите за обяснението и давате ясен отговор.',
            leadsTo: 'bus_7',
          },
        ],
      },
      // --- Node 6: User asks about time ---
      {
        id: 'bus_6',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'bus_6a',
            textIT: 'C\'è un autobus la mattina? Verso le nove?',
            textBG: 'Има ли автобус сутринта? Към девет?',
            quality: 'perfect',
            feedback: 'Перфектно! „Verso le nove" е естествен начин да кажете приблизителен час.',
            leadsTo: 'bus_7',
          },
          {
            id: 'bus_6b',
            textIT: 'Domani mattina, per favore.',
            textBG: 'Утре сутринта, моля.',
            quality: 'good',
            feedback: 'Добре! Ясно указвате кога искате да пътувате.',
            leadsTo: 'bus_7',
          },
          {
            id: 'bus_6c',
            textIT: 'Quando parte il prossimo autobus?',
            textBG: 'Кога тръгва следващият автобус?',
            quality: 'good',
            feedback: 'Много добре! „Il prossimo" (следващият) е полезна дума за разписания.',
            leadsTo: 'bus_7_next',
          },
        ],
      },
      // --- Node 7: Anna gives schedule ---
      {
        id: 'bus_7',
        speaker: 'npc',
        textIT: 'Sì! C\'è un autobus alle nove e quindici. Parte dalla banchina numero tre. Ecco il biglietto!',
        textBG: 'Да! Има автобус в девет и петнадесет. Тръгва от перон номер три. Ето билета!',
        phonetic: 'Си! Чè ун аутобус але нове е куиндичи. Парте дала банкина нумеро тре. Еко ил бильето!',
        next: 'bus_8',
      },
      // --- Node 7 next ---
      {
        id: 'bus_7_next',
        speaker: 'npc',
        textIT: 'Il prossimo autobus per Firenze parte alle quattordici e trenta, dalla banchina numero tre. Ecco il biglietto!',
        textBG: 'Следващият автобус за Флоренция тръгва в четиринадесет и тридесет, от перон номер три. Ето билета!',
        phonetic: 'Ил просимо аутобус пер Фиренце парте але куаторди е тре, дала банкина нумеро тре. Еко ил бильето!',
        next: 'bus_8',
      },
      // --- Node 8: User asks about platform or says thanks ---
      {
        id: 'bus_8',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'bus_8a',
            textIT: 'Grazie mille! Scusi, dov\'è la banchina numero tre?',
            textBG: 'Благодаря много! Извинете, къде е перон номер три?',
            quality: 'perfect',
            feedback: 'Отлично! Благодарите и задавате практичен въпрос. „Dov\'è" е незаменим израз.',
            leadsTo: 'bus_9',
          },
          {
            id: 'bus_8b',
            textIT: 'Grazie! Quanto dura il viaggio?',
            textBG: 'Благодаря! Колко време трае пътуването?',
            quality: 'good',
            feedback: 'Добре! „Quanto dura il viaggio?" е много полезен въпрос за пътуване.',
            leadsTo: 'bus_9_duration',
          },
          {
            id: 'bus_8c',
            textIT: 'Grazie, arrivederci!',
            textBG: 'Благодаря, довиждане!',
            quality: 'good',
            feedback: 'Добре! Кратко и учтиво.',
            leadsTo: 'bus_end',
          },
        ],
      },
      // --- Node 9: Anna gives directions ---
      {
        id: 'bus_9',
        speaker: 'npc',
        textIT: 'La banchina tre è là in fondo, a sinistra. Non può sbagliare! Buon viaggio!',
        textBG: 'Перон три е ей там накрая, наляво. Не може да сбъркате! Приятно пътуване!',
        phonetic: 'Ла банкина тре è лà ин фондо, а синистра. Нон пуо сбальяре! Буон виаджо!',
        next: 'bus_end_user',
      },
      // --- Node 9 duration ---
      {
        id: 'bus_9_duration',
        speaker: 'npc',
        textIT: 'Il viaggio dura circa due ore. La banchina è là in fondo, a sinistra. Buon viaggio!',
        textBG: 'Пътуването трае около два часа. Перонът е ей там накрая, наляво. Приятно пътуване!',
        phonetic: 'Ил виаджо дура чирка дуе оре. Ла банкина è лà ин фондо, а синистра. Буон виаджо!',
        next: 'bus_end_user',
      },
      // --- User says goodbye ---
      {
        id: 'bus_end_user',
        speaker: 'user',
        textIT: '',
        textBG: '',
        phonetic: '',
        options: [
          {
            id: 'bus_end_a',
            textIT: 'Grazie mille! Molto gentile. Arrivederci!',
            textBG: 'Благодаря много! Много сте любезна. Довиждане!',
            quality: 'perfect',
            feedback: 'Перфектно! Комплиментът „molto gentile" е чудесен завършек.',
            leadsTo: 'bus_end',
          },
          {
            id: 'bus_end_b',
            textIT: 'Grazie! Buona giornata!',
            textBG: 'Благодаря! Хубав ден!',
            quality: 'good',
            feedback: 'Добре! „Buona giornata" е приятно пожелание.',
            leadsTo: 'bus_end',
          },
          {
            id: 'bus_end_c',
            textIT: 'Ok, grazie. Ciao!',
            textBG: 'Ок, благодаря. Чао!',
            quality: 'awkward',
            feedback: '„Ciao" е неформално за непознат човек. По-добре е „arrivederci" или „buona giornata".',
            leadsTo: 'bus_end',
          },
        ],
      },
      // --- End node ---
      {
        id: 'bus_end',
        speaker: 'npc',
        textIT: 'Arrivederci e buon viaggio!',
        textBG: 'Довиждане и приятно пътуване!',
        phonetic: 'Ариведерчи е буон виаджо!',
      },
    ],
    keyPhrases: [
      { it: 'Vorrei un biglietto per Firenze.', bg: 'Бих искал/а билет за Флоренция.', phonetic: 'Ворей ун бильето пер Фиренце.' },
      { it: 'Andata e ritorno.', bg: 'Отиване и връщане.', phonetic: 'Андата е риторно.' },
      { it: 'A che ora parte l\'autobus?', bg: 'В колко часа тръгва автобусът?', phonetic: 'А ке ора парте лаутобус?' },
      { it: 'Dov\'è la banchina numero tre?', bg: 'Къде е перон номер три?', phonetic: 'Довè ла банкина нумеро тре?' },
      { it: 'Quanto dura il viaggio?', bg: 'Колко време трае пътуването?', phonetic: 'Куанто дура ил виаджо?' },
    ],
  },
];
