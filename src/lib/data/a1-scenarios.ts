import type { Scenario } from '../types';

export const a1Scenarios: Scenario[] = [
  // ============================================================
  // 1. Поръчване в ресторант / Al ristorante
  // ============================================================
  {
    id: 'a1_restaurant',
    titleBG: 'Поръчване в ресторант',
    titleIT: 'Al ristorante',
    level: 'A1',
    icon: '🍽️',
    situationBG: 'Вие сте в италиански ресторант и искате да поръчате вечеря.',
    dialogue: [
      {
        speaker: 'Cameriere',
        textIT: 'Buonasera! Benvenuto. Per quante persone?',
        textBG: 'Добър вечер! Добре дошли. За колко души?',
        phonetic: 'Буонасера! Бенвенуто. Пер куанте персоне?',
        isKeyPhrase: true,
      },
      {
        speaker: 'Cliente',
        textIT: 'Buonasera. Per una persona, per favore.',
        textBG: 'Добър вечер. За един човек, моля.',
        phonetic: 'Буонасера. Пер уна персона, пер фаворе.',
      },
      {
        speaker: 'Cameriere',
        textIT: 'Prego, si accomodi. Ecco il menù.',
        textBG: 'Заповядайте, настанете се. Ето менюто.',
        phonetic: 'Прего, си акомоди. Еко ил менù.',
      },
      {
        speaker: 'Cliente',
        textIT: 'Grazie. Cosa mi consiglia?',
        textBG: 'Благодаря. Какво ми препоръчвате?',
        phonetic: 'Грацие. Коза ми консиля?',
      },
      {
        speaker: 'Cameriere',
        textIT: 'Come primo abbiamo degli spaghetti alla carbonara molto buoni.',
        textBG: 'Като първо ястие имаме много хубави спагети карбонара.',
        phonetic: 'Коме примо абямо дели спагети ала карбонара молто буони.',
      },
      {
        speaker: 'Cliente',
        textIT: 'Perfetto, prendo gli spaghetti alla carbonara.',
        textBG: 'Чудесно, ще взема спагети карбонара.',
        phonetic: 'Перфето, прендо ли спагети ала карбонара.',
        isKeyPhrase: true,
      },
      {
        speaker: 'Cameriere',
        textIT: 'E come secondo? Abbiamo una bistecca alla griglia ottima.',
        textBG: 'А като второ ястие? Имаме отличен бифтек на скара.',
        phonetic: 'Е коме секондо? Абямо уна бистека ала гриля отима.',
      },
      {
        speaker: 'Cliente',
        textIT: 'Sì, la bistecca va bene. E da bere, un bicchiere di vino rosso.',
        textBG: 'Да, бифтекът е добре. А за пиене, чаша червено вино.',
        phonetic: 'Си, ла бистека ва бене. Е да бере, ун бикиере ди вино росо.',
        isKeyPhrase: true,
      },
      {
        speaker: 'Cameriere',
        textIT: 'Benissimo. Desidera anche un dolce?',
        textBG: 'Чудесно. Желаете ли и десерт?',
        phonetic: 'Бенисимо. Дезидера анке ун долче?',
      },
      {
        speaker: 'Cliente',
        textIT: 'No, grazie. Solo un caffè alla fine.',
        textBG: 'Не, благодаря. Само едно кафе накрая.',
        phonetic: 'Но, грацие. Соло ун кафè ала фине.',
      },
      {
        speaker: 'Cliente',
        textIT: 'Il conto, per favore.',
        textBG: 'Сметката, моля.',
        phonetic: 'Ил конто, пер фаворе.',
        isKeyPhrase: true,
      },
      {
        speaker: 'Cameriere',
        textIT: 'Certo, sono venticinque euro in tutto.',
        textBG: 'Разбира се, двадесет и пет евро общо.',
        phonetic: 'Черто, соно вентичинкуе еуро ин туто.',
      },
    ],
    keyPhrases: [
      {
        it: 'Per quante persone?',
        bg: 'За колко души?',
        phonetic: 'Пер куанте персоне?',
      },
      {
        it: 'Prendo gli spaghetti.',
        bg: 'Ще взема спагетите.',
        phonetic: 'Прендо ли спагети.',
      },
      {
        it: 'Da bere, un bicchiere di vino rosso.',
        bg: 'За пиене, чаша червено вино.',
        phonetic: 'Да бере, ун бикиере ди вино росо.',
      },
      {
        it: 'Il conto, per favore.',
        bg: 'Сметката, моля.',
        phonetic: 'Ил конто, пер фаворе.',
      },
      {
        it: 'Cosa mi consiglia?',
        bg: 'Какво ми препоръчвате?',
        phonetic: 'Коза ми консиля?',
      },
    ],
    quiz: [
      {
        question: 'За колко души иска маса клиентът?',
        options: ['За двама', 'За един', 'За трима', 'За четирима'],
        correctIndex: 1,
      },
      {
        question: 'Какво поръчва клиентът като първо ястие?',
        options: ['Пица Маргарита', 'Лазаня', 'Спагети карбонара', 'Ризото'],
        correctIndex: 2,
      },
      {
        question: 'Какво иска клиентът за пиене?',
        options: ['Бира', 'Вода', 'Чаша червено вино', 'Портокалов сок'],
        correctIndex: 2,
      },
      {
        question: 'Колко струва сметката?',
        options: ['Петнадесет евро', 'Двадесет евро', 'Тридесет евро', 'Двадесет и пет евро'],
        correctIndex: 3,
      },
    ],
  },

  // ============================================================
  // 2. Питане за път / Chiedere indicazioni
  // ============================================================
  {
    id: 'a1_directions',
    titleBG: 'Питане за път',
    titleIT: 'Chiedere indicazioni',
    level: 'A1',
    icon: '🗺️',
    situationBG: 'Вие сте турист в Рим и питате за пътя до Колизеума.',
    dialogue: [
      {
        speaker: 'Cliente',
        textIT: 'Mi scusi, come posso arrivare al Colosseo?',
        textBG: 'Извинете, как мога да стигна до Колизеума?',
        phonetic: 'Ми скузи, коме посо аривàре ал Колосео?',
        isKeyPhrase: true,
      },
      {
        speaker: 'Passante',
        textIT: 'Certo! Vada sempre dritto per questa strada.',
        textBG: 'Разбира се! Вървете все направо по тази улица.',
        phonetic: 'Черто! Вада семпре дрито пер куеста страда.',
        isKeyPhrase: true,
      },
      {
        speaker: 'Cliente',
        textIT: 'Sempre dritto? E poi?',
        textBG: 'Все направо? И после?',
        phonetic: 'Семпре дрито? Е пой?',
      },
      {
        speaker: 'Passante',
        textIT: 'Poi, al semaforo, giri a destra.',
        textBG: 'После, на светофара, завийте надясно.',
        phonetic: 'Пой, ал семафоро, джири а дестра.',
        isKeyPhrase: true,
      },
      {
        speaker: 'Cliente',
        textIT: 'A destra al semaforo. Va bene.',
        textBG: 'Надясно на светофара. Добре.',
        phonetic: 'А дестра ал семафоро. Ва бене.',
      },
      {
        speaker: 'Passante',
        textIT: 'Dopo duecento metri, giri a sinistra. Il Colosseo è lì davanti.',
        textBG: 'След двеста метра завийте наляво. Колизеумът е точно пред вас.',
        phonetic: 'Допо дуеченто метри, джири а синистра. Ил Колосео è ли даванти.',
      },
      {
        speaker: 'Cliente',
        textIT: 'È lontano da qui?',
        textBG: 'Далече ли е оттук?',
        phonetic: 'È лонтано да куи?',
        isKeyPhrase: true,
      },
      {
        speaker: 'Passante',
        textIT: 'No, sono circa dieci minuti a piedi.',
        textBG: 'Не, около десет минути пеша.',
        phonetic: 'Но, соно чирка диечи минути а пиеди.',
      },
      {
        speaker: 'Cliente',
        textIT: 'Grazie mille! Lei è molto gentile.',
        textBG: 'Много благодаря! Вие сте много любезен.',
        phonetic: 'Грацие миле! Лей è молто джентиле.',
      },
      {
        speaker: 'Passante',
        textIT: 'Di niente! Buona passeggiata!',
        textBG: 'Няма за какво! Приятна разходка!',
        phonetic: 'Ди ниенте! Буона паседжата!',
      },
    ],
    keyPhrases: [
      {
        it: 'Come posso arrivare a...?',
        bg: 'Как мога да стигна до...?',
        phonetic: 'Коме посо аривàре а...?',
      },
      {
        it: 'Vada sempre dritto.',
        bg: 'Вървете все направо.',
        phonetic: 'Вада семпре дрито.',
      },
      {
        it: 'Giri a destra / a sinistra.',
        bg: 'Завийте надясно / наляво.',
        phonetic: 'Джири а дестра / а синистра.',
      },
      {
        it: 'È lontano da qui?',
        bg: 'Далече ли е оттук?',
        phonetic: 'È лонтано да куи?',
      },
    ],
    quiz: [
      {
        question: 'Къде иска да стигне туристът?',
        options: ['До Ватикана', 'До Колизеума', 'До фонтана Треви', 'До гарата'],
        correctIndex: 1,
      },
      {
        question: 'В каква посока трябва да завие на светофара?',
        options: ['Наляво', 'Направо', 'Надясно', 'Назад'],
        correctIndex: 2,
      },
      {
        question: 'Колко време отнема пътят пеша?',
        options: ['Пет минути', 'Десет минути', 'Двадесет минути', 'Половин час'],
        correctIndex: 1,
      },
    ],
  },

  // ============================================================
  // 3. В супермаркета / Al supermercato
  // ============================================================
  {
    id: 'a1_supermarket',
    titleBG: 'В супермаркета',
    titleIT: 'Al supermercato',
    level: 'A1',
    icon: '🛒',
    situationBG: 'Пазарувате в италиански супермаркет за първи път.',
    dialogue: [
      {
        speaker: 'Cliente',
        textIT: 'Mi scusi, dove posso trovare il pane?',
        textBG: 'Извинете, къде мога да намеря хляб?',
        phonetic: 'Ми скузи, дове посо тровàре ил пане?',
        isKeyPhrase: true,
      },
      {
        speaker: 'Cassiere',
        textIT: 'Il pane è in fondo a sinistra, nella corsia tre.',
        textBG: 'Хлябът е в дъното вляво, в пътека три.',
        phonetic: 'Ил пане è ин фондо а синистра, нела корсиа тре.',
      },
      {
        speaker: 'Cliente',
        textIT: 'Grazie. E il latte, dov\'è?',
        textBG: 'Благодаря. А млякото къде е?',
        phonetic: 'Грацие. Е ил лате, довè?',
      },
      {
        speaker: 'Cassiere',
        textIT: 'Il latte è nel reparto frigo, corsia cinque.',
        textBG: 'Млякото е в хладилната секция, пътека пет.',
        phonetic: 'Ил лате è нел репарто фриго, корсиа чинкуе.',
      },
      {
        speaker: 'Cliente',
        textIT: 'Quanto costa questo formaggio?',
        textBG: 'Колко струва това сирене?',
        phonetic: 'Куанто коста куесто формаджо?',
        isKeyPhrase: true,
      },
      {
        speaker: 'Cassiere',
        textIT: 'Quel formaggio costa quattro euro e cinquanta.',
        textBG: 'Това сирене струва четири евро и петдесет.',
        phonetic: 'Куел формаджо коста куатро еуро е чинкуанта.',
      },
      {
        speaker: 'Cliente',
        textIT: 'Va bene, lo prendo. Accettate la carta di credito?',
        textBG: 'Добре, ще го взема. Приемате ли кредитна карта?',
        phonetic: 'Ва бене, ло прендо. Ачетате ла карта ди кредито?',
        isKeyPhrase: true,
      },
      {
        speaker: 'Cassiere',
        textIT: 'Sì, certo. Carta o contanti, come preferisce.',
        textBG: 'Да, разбира се. С карта или в брой, както предпочитате.',
        phonetic: 'Си, черто. Карта о контанти, коме преферише.',
      },
      {
        speaker: 'Cassiere',
        textIT: 'Il totale è dodici euro e trenta centesimi. Vuole il sacchetto?',
        textBG: 'Общата сума е дванадесет евро и тридесет цента. Искате ли торбичка?',
        phonetic: 'Ил тотале è додичи еуро е трента чентезими. Вуоле ил сакето?',
        isKeyPhrase: true,
      },
      {
        speaker: 'Cliente',
        textIT: 'Sì, un sacchetto, per favore. Ecco la carta.',
        textBG: 'Да, една торбичка, моля. Ето картата.',
        phonetic: 'Си, ун сакето, пер фаворе. Еко ла карта.',
      },
    ],
    keyPhrases: [
      {
        it: 'Dove posso trovare...?',
        bg: 'Къде мога да намеря...?',
        phonetic: 'Дове посо тровàре...?',
      },
      {
        it: 'Quanto costa?',
        bg: 'Колко струва?',
        phonetic: 'Куанто коста?',
      },
      {
        it: 'Accettate la carta di credito?',
        bg: 'Приемате ли кредитна карта?',
        phonetic: 'Ачетате ла карта ди кредито?',
      },
      {
        it: 'Vuole il sacchetto?',
        bg: 'Искате ли торбичка?',
        phonetic: 'Вуоле ил сакето?',
      },
    ],
    quiz: [
      {
        question: 'В коя пътека е хлябът?',
        options: ['Пътека едно', 'Пътека две', 'Пътека три', 'Пътека пет'],
        correctIndex: 2,
      },
      {
        question: 'Колко струва сиренето?',
        options: ['Три евро', 'Четири евро и петдесет', 'Пет евро', 'Шест евро'],
        correctIndex: 1,
      },
      {
        question: 'Каква е общата сума за покупките?',
        options: [
          'Десет евро',
          'Единадесет евро и петдесет',
          'Дванадесет евро и тридесет',
          'Петнадесет евро',
        ],
        correctIndex: 2,
      },
    ],
  },
];
