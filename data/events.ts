export interface Event {
  id: string;
  date: string;
  month: string;
  name: string;
  desc: string;
}

export const events: Event[] = [
  {
    id: '1',
    date: '07',
    month: 'Martie 2026',
    name: 'Live Jazz & Craft Beer',
    desc: 'O seară relaxantă cu jazz live, selecție specială de beri artizanale și platouri de brânzeturi. Intrare liberă.',
  },
  {
    id: '2',
    date: '15',
    month: 'Martie 2026',
    name: 'Beer Tasting Night',
    desc: 'Degustare ghidată de 8 beri craft cu brewmaster-ul nostru. Locuri limitate — rezervare necesară.',
  },
  {
    id: '3',
    date: '22',
    month: 'Martie 2026',
    name: 'Open Mic Night',
    desc: 'Seara scenei deschise — muzicieni locali, bere proaspătă și atmosferă de taproom autentică.',
  },
];
