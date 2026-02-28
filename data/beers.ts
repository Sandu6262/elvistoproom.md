export interface Beer {
  id: string;
  number: string;
  type: string;
  name: string;
  desc: string;
  abv: string;
  ibu: string;
  price: string;
}

export const beers: Beer[] = [
  {
    id: '1',
    number: '01',
    type: 'Pale Lager',
    name: 'Elvis Golden',
    desc: 'Lagăr ușor și răcoritor, cu note de cereale, un hint de flori și o amăreală delicată. Perfectă pentru orice moment.',
    abv: '4.8% ABV',
    ibu: '18 IBU',
    price: '85 MDL',
  },
  {
    id: '2',
    number: '02',
    type: 'IPA — India Pale Ale',
    name: "King's Hops",
    desc: 'IPA tropicală cu Citra și Mosaic. Note intense de mango, ananas și grapefruit. Uscată și satisfăcătoare.',
    abv: '6.5% ABV',
    ibu: '55 IBU',
    price: '105 MDL',
  },
  {
    id: '3',
    number: '03',
    type: 'Wheat Beer',
    name: 'Memphis Weizen',
    desc: 'Bere de grâu în stil bavarez, cu note de banana, cuișoare și citrice. Tulbure, cremoasă și răcoritoare.',
    abv: '5.2% ABV',
    ibu: '12 IBU',
    price: '95 MDL',
  },
  {
    id: '4',
    number: '04',
    type: 'Stout',
    name: 'Velvet Presley',
    desc: 'Stout catifelat cu note de ciocolată neagră, cafea espresso și caramel. Bogat, rotund și reconfortant.',
    abv: '5.8% ABV',
    ibu: '35 IBU',
    price: '105 MDL',
  },
  {
    id: '5',
    number: '05',
    type: 'Sour — Gose',
    name: 'Graceland Sour',
    desc: 'Gose cu piersici și sare. Acidă, fructoasă și extrem de refreshing. Ideală pe timp de vară sau oricând vrei ceva diferit.',
    abv: '4.2% ABV',
    ibu: '8 IBU',
    price: '105 MDL',
  },
  {
    id: '6',
    number: '06',
    type: 'Session IPA',
    name: 'Jailhouse Session',
    desc: 'IPA ușoară, de sesion, cu aromă puternică de citrice și pin, dar cu o concentrație scăzută de alcool. Poți bea toată seara.',
    abv: '3.9% ABV',
    ibu: '40 IBU',
    price: '85 MDL',
  },
  {
    id: '7',
    number: '07',
    type: 'Porter',
    name: "Rock'n'Porter",
    desc: 'Porter robust cu note de pâine prăjită, cacao și fructe uscate. Corp mediu, finish uscat și elegant.',
    abv: '5.5% ABV',
    ibu: '28 IBU',
    price: '95 MDL',
  },
  {
    id: '8',
    number: '08',
    type: 'Hazy IPA',
    name: 'Blue Suede Haze',
    desc: 'New England IPA cremoasă și tulbure, cu note de papaya, piersici și vanilie. Amăreală soft, corp plin.',
    abv: '6.8% ABV',
    ibu: '25 IBU',
    price: '115 MDL',
  },
];
