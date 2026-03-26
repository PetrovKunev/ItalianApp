import type { Verb } from '../types';

export const allVerbs: Verb[] = [
  // 1. essere (съм) - irregular
  {
    id: 'essere',
    infinitive: 'essere',
    meaningBG: 'съм',
    group: 'irregular',
    isIrregular: true,
    level: 'A1',
    tenses: {
      presente: {
        io: 'sono',
        tu: 'sei',
        lui: 'è',
        noi: 'siamo',
        voi: 'siete',
        loro: 'sono',
      },
      passato_prossimo: {
        io: 'sono stato/a',
        tu: 'sei stato/a',
        lui: 'è stato/a',
        noi: 'siamo stati/e',
        voi: 'siete stati/e',
        loro: 'sono stati/e',
      },
    },
  },
  // 2. avere (имам) - irregular
  {
    id: 'avere',
    infinitive: 'avere',
    meaningBG: 'имам',
    group: 'irregular',
    isIrregular: true,
    level: 'A1',
    tenses: {
      presente: {
        io: 'ho',
        tu: 'hai',
        lui: 'ha',
        noi: 'abbiamo',
        voi: 'avete',
        loro: 'hanno',
      },
      passato_prossimo: {
        io: 'ho avuto',
        tu: 'hai avuto',
        lui: 'ha avuto',
        noi: 'abbiamo avuto',
        voi: 'avete avuto',
        loro: 'hanno avuto',
      },
    },
  },
  // 3. fare (правя) - irregular
  {
    id: 'fare',
    infinitive: 'fare',
    meaningBG: 'правя',
    group: 'irregular',
    isIrregular: true,
    level: 'A1',
    tenses: {
      presente: {
        io: 'faccio',
        tu: 'fai',
        lui: 'fa',
        noi: 'facciamo',
        voi: 'fate',
        loro: 'fanno',
      },
      passato_prossimo: {
        io: 'ho fatto',
        tu: 'hai fatto',
        lui: 'ha fatto',
        noi: 'abbiamo fatto',
        voi: 'avete fatto',
        loro: 'hanno fatto',
      },
    },
  },
  // 4. andare (отивам) - irregular
  {
    id: 'andare',
    infinitive: 'andare',
    meaningBG: 'отивам',
    group: 'irregular',
    isIrregular: true,
    level: 'A1',
    tenses: {
      presente: {
        io: 'vado',
        tu: 'vai',
        lui: 'va',
        noi: 'andiamo',
        voi: 'andate',
        loro: 'vanno',
      },
      passato_prossimo: {
        io: 'sono andato/a',
        tu: 'sei andato/a',
        lui: 'è andato/a',
        noi: 'siamo andati/e',
        voi: 'siete andati/e',
        loro: 'sono andati/e',
      },
    },
  },
  // 5. potere (мога) - irregular
  {
    id: 'potere',
    infinitive: 'potere',
    meaningBG: 'мога',
    group: 'irregular',
    isIrregular: true,
    level: 'A1',
    tenses: {
      presente: {
        io: 'posso',
        tu: 'puoi',
        lui: 'può',
        noi: 'possiamo',
        voi: 'potete',
        loro: 'possono',
      },
      passato_prossimo: {
        io: 'ho potuto',
        tu: 'hai potuto',
        lui: 'ha potuto',
        noi: 'abbiamo potuto',
        voi: 'avete potuto',
        loro: 'hanno potuto',
      },
    },
  },
  // 6. volere (искам) - irregular
  {
    id: 'volere',
    infinitive: 'volere',
    meaningBG: 'искам',
    group: 'irregular',
    isIrregular: true,
    level: 'A1',
    tenses: {
      presente: {
        io: 'voglio',
        tu: 'vuoi',
        lui: 'vuole',
        noi: 'vogliamo',
        voi: 'volete',
        loro: 'vogliono',
      },
      passato_prossimo: {
        io: 'ho voluto',
        tu: 'hai voluto',
        lui: 'ha voluto',
        noi: 'abbiamo voluto',
        voi: 'avete voluto',
        loro: 'hanno voluto',
      },
    },
  },
  // 7. dovere (трябва) - irregular
  {
    id: 'dovere',
    infinitive: 'dovere',
    meaningBG: 'трябва',
    group: 'irregular',
    isIrregular: true,
    level: 'A1',
    tenses: {
      presente: {
        io: 'devo',
        tu: 'devi',
        lui: 'deve',
        noi: 'dobbiamo',
        voi: 'dovete',
        loro: 'devono',
      },
      passato_prossimo: {
        io: 'ho dovuto',
        tu: 'hai dovuto',
        lui: 'ha dovuto',
        noi: 'abbiamo dovuto',
        voi: 'avete dovuto',
        loro: 'hanno dovuto',
      },
    },
  },
  // 8. dire (казвам) - irregular
  {
    id: 'dire',
    infinitive: 'dire',
    meaningBG: 'казвам',
    group: 'irregular',
    isIrregular: true,
    level: 'A1',
    tenses: {
      presente: {
        io: 'dico',
        tu: 'dici',
        lui: 'dice',
        noi: 'diciamo',
        voi: 'dite',
        loro: 'dicono',
      },
      passato_prossimo: {
        io: 'ho detto',
        tu: 'hai detto',
        lui: 'ha detto',
        noi: 'abbiamo detto',
        voi: 'avete detto',
        loro: 'hanno detto',
      },
    },
  },
  // 9. venire (идвам) - irregular
  {
    id: 'venire',
    infinitive: 'venire',
    meaningBG: 'идвам',
    group: 'irregular',
    isIrregular: true,
    level: 'A1',
    tenses: {
      presente: {
        io: 'vengo',
        tu: 'vieni',
        lui: 'viene',
        noi: 'veniamo',
        voi: 'venite',
        loro: 'vengono',
      },
    },
  },
  // 10. dare (давам) - irregular
  {
    id: 'dare',
    infinitive: 'dare',
    meaningBG: 'давам',
    group: 'irregular',
    isIrregular: true,
    level: 'A1',
    tenses: {
      presente: {
        io: 'do',
        tu: 'dai',
        lui: 'dà',
        noi: 'diamo',
        voi: 'date',
        loro: 'danno',
      },
    },
  },
  // 11. stare (стоя) - irregular
  {
    id: 'stare',
    infinitive: 'stare',
    meaningBG: 'стоя',
    group: 'irregular',
    isIrregular: true,
    level: 'A1',
    tenses: {
      presente: {
        io: 'sto',
        tu: 'stai',
        lui: 'sta',
        noi: 'stiamo',
        voi: 'state',
        loro: 'stanno',
      },
    },
  },
  // 12. sapere (знам) - irregular
  {
    id: 'sapere',
    infinitive: 'sapere',
    meaningBG: 'знам',
    group: 'irregular',
    isIrregular: true,
    level: 'A1',
    tenses: {
      presente: {
        io: 'so',
        tu: 'sai',
        lui: 'sa',
        noi: 'sappiamo',
        voi: 'sapete',
        loro: 'sanno',
      },
    },
  },
  // 13. parlare (говоря) - -are regular
  {
    id: 'parlare',
    infinitive: 'parlare',
    meaningBG: 'говоря',
    group: '-are',
    isIrregular: false,
    level: 'A2',
    tenses: {
      presente: {
        io: 'parlo',
        tu: 'parli',
        lui: 'parla',
        noi: 'parliamo',
        voi: 'parlate',
        loro: 'parlano',
      },
    },
  },
  // 14. mangiare (ям) - -are regular
  {
    id: 'mangiare',
    infinitive: 'mangiare',
    meaningBG: 'ям',
    group: '-are',
    isIrregular: false,
    level: 'A2',
    tenses: {
      presente: {
        io: 'mangio',
        tu: 'mangi',
        lui: 'mangia',
        noi: 'mangiamo',
        voi: 'mangiate',
        loro: 'mangiano',
      },
    },
  },
  // 15. lavorare (работя) - -are regular
  {
    id: 'lavorare',
    infinitive: 'lavorare',
    meaningBG: 'работя',
    group: '-are',
    isIrregular: false,
    level: 'A2',
    tenses: {
      presente: {
        io: 'lavoro',
        tu: 'lavori',
        lui: 'lavora',
        noi: 'lavoriamo',
        voi: 'lavorate',
        loro: 'lavorano',
      },
    },
  },
  // 16. abitare (живея) - -are regular
  {
    id: 'abitare',
    infinitive: 'abitare',
    meaningBG: 'живея',
    group: '-are',
    isIrregular: false,
    level: 'A2',
    tenses: {
      presente: {
        io: 'abito',
        tu: 'abiti',
        lui: 'abita',
        noi: 'abitiamo',
        voi: 'abitate',
        loro: 'abitano',
      },
    },
  },
  // 17. scrivere (пиша) - -ere regular
  {
    id: 'scrivere',
    infinitive: 'scrivere',
    meaningBG: 'пиша',
    group: '-ere',
    isIrregular: false,
    level: 'A2',
    tenses: {
      presente: {
        io: 'scrivo',
        tu: 'scrivi',
        lui: 'scrive',
        noi: 'scriviamo',
        voi: 'scrivete',
        loro: 'scrivono',
      },
    },
  },
  // 18. leggere (чета) - -ere irregular
  {
    id: 'leggere',
    infinitive: 'leggere',
    meaningBG: 'чета',
    group: '-ere',
    isIrregular: true,
    level: 'A2',
    tenses: {
      presente: {
        io: 'leggo',
        tu: 'leggi',
        lui: 'legge',
        noi: 'leggiamo',
        voi: 'leggete',
        loro: 'leggono',
      },
    },
  },
  // 19. dormire (спя) - -ire regular
  {
    id: 'dormire',
    infinitive: 'dormire',
    meaningBG: 'спя',
    group: '-ire',
    isIrregular: false,
    level: 'A2',
    tenses: {
      presente: {
        io: 'dormo',
        tu: 'dormi',
        lui: 'dorme',
        noi: 'dormiamo',
        voi: 'dormite',
        loro: 'dormono',
      },
    },
  },
  // 20. capire (разбирам) - -ire (with -isc-)
  {
    id: 'capire',
    infinitive: 'capire',
    meaningBG: 'разбирам',
    group: '-ire',
    isIrregular: false,
    level: 'A2',
    tenses: {
      presente: {
        io: 'capisco',
        tu: 'capisci',
        lui: 'capisce',
        noi: 'capiamo',
        voi: 'capite',
        loro: 'capiscono',
      },
    },
  },
];
