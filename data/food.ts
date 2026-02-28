export interface MenuItem {
  name: string;
  price: string;
  desc: string;
  tag?: string;
}

export interface FoodCategory {
  id: string;
  label: string;
  items: MenuItem[];
  note?: string;
}

export const foodCategories: FoodCategory[] = [
  {
    id: 'starters',
    label: 'Starters',
    items: [
      {
        name: 'Nachos cu Guacamole',
        price: '135 MDL',
        desc: 'Chips de tortilla crocante, guacamole proaspăt, salsa de roșii, smântână, jalapeños și cheddar topit.',
        tag: 'Vegetarian',
      },
      {
        name: 'Aripioare Buffalo',
        price: '180 MDL',
        desc: 'Aripioare de pui crocante în sos buffalo picant, servite cu dressing blue cheese și țelină.',
      },
      {
        name: 'Platter de Brânzeturi',
        price: '215 MDL',
        desc: 'Selecție de brânzeturi artizanale românești și europene, cu miere, nuci, gem de smochine și pâine de casă.',
      },
      {
        name: 'Halloumi Prăjit',
        price: '155 MDL',
        desc: 'Halloumi auriu servit cu salată de rucola, roșii cherry, reducție de rodie și crutoane cu usturoi.',
        tag: 'New',
      },
      {
        name: 'Soup of the Day',
        price: '105 MDL',
        desc: 'Supă zilnică preparată cu ingrediente locale și sezoniere. Întreabă chelnerul pentru preparatul zilei.',
      },
      {
        name: 'Baked Pretzels',
        price: '120 MDL',
        desc: 'Covrigi moi în stil bavarez, cu fleur de sel, serviti cu sos de muștar cu miere și unt cu ierburi.',
      },
    ],
  },
  {
    id: 'main',
    label: 'Main Course',
    items: [
      {
        name: 'Pulled Pork Sandwich',
        price: '230 MDL',
        desc: 'Porc afumat lent timp de 12 ore, în sos BBQ de casă, cu varză murată, ceapă caramelizată, în brioche toast.',
      },
      {
        name: 'Fish & Chips',
        price: '250 MDL',
        desc: 'File de cod în aluat de bere ELVIS, cartofi wedges, sos tartar de casă, lămâie și mazăre piure.',
      },
      {
        name: 'Mushroom Risotto',
        price: '210 MDL',
        desc: 'Risotto cremos cu ciuperci mix (shiitake, porcini, champignon), parmezan, trufe și ulei de rozmarin.',
        tag: 'Vegetarian',
      },
      {
        name: 'Grilled Chicken Platter',
        price: '265 MDL',
        desc: 'Piept de pui marinat în bere și ierburi, la grătar, cu garnitură de legume sezoniere și cartofi prăjiți.',
      },
      {
        name: 'Pastramă de Vită',
        price: '310 MDL',
        desc: 'Pastramă de vită românească artizanală, cu varză murată, hrean și pâine de secară prăjită.',
      },
      {
        name: 'Beer Can Chicken',
        price: '335 MDL',
        desc: 'Pui întreg gătit pe doză de bere ELVIS, cu piele crocantă și interior suculent, cu cartofi noi și salată verde.',
        tag: 'Best seller',
      },
    ],
  },
  {
    id: 'burgers',
    label: 'Burgeri',
    items: [
      {
        name: 'The Elvis Burger',
        price: '250 MDL',
        desc: 'Beef 200g, cheddar, bacon crocant, ceapă caramelizată, sos BBQ, salată, roșie, cornichon — în brioche prăjit.',
        tag: 'Clasic',
      },
      {
        name: 'Smash Burger',
        price: '265 MDL',
        desc: 'Double smash patty (2x100g), American cheese, sos special Elvis, muraturi, ceapă crocantă în brioche auriu.',
      },
      {
        name: 'Mushroom Burger',
        price: '210 MDL',
        desc: 'Patty de ciuperci portobello la grătar, brie topit, rucola, aioli de trufe și roșii uscate.',
        tag: 'Vegetarian',
      },
      {
        name: 'Crispy Chicken Burger',
        price: '240 MDL',
        desc: 'Piept de pui pane crocant, coleslaw, jalapeños murați, sos ranch și varză roșie în brioche prăjit.',
      },
    ],
    note: '* Toți burgerii sunt serviți cu cartofi prăjiți sau salată verde. Extra: sweet potato fries +40 MDL.',
  },
  {
    id: 'desserts',
    label: 'Deserturi',
    items: [
      {
        name: 'Brownie cu Stout',
        price: '135 MDL',
        desc: 'Brownie de ciocolată neagră preparată cu stout-ul nostru Velvet Presley, servit cu înghețată de vanilie.',
      },
      {
        name: 'Cheesecake New York',
        price: '145 MDL',
        desc: 'Cheesecake clasic cremă cu baza de biscuiți, coulis de fructe de pădure și mentă proaspătă.',
      },
      {
        name: 'Crème Brûlée',
        price: '145 MDL',
        desc: 'Crème brûlée clasică cu vanilie de Madagascar și caramel crocant, servită cu fructe de sezon.',
      },
      {
        name: 'Papanași',
        price: '120 MDL',
        desc: 'Papanași tradiționali românești prăjiți, cu smântână proaspătă și dulceață de vișine de casă.',
        tag: 'Local',
      },
    ],
  },
];
