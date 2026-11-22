export type Category = 'fruit' | 'vegetable';

export type CatalogItem = {
  id: string;
  category: Category;
  emoji: string;
  de: string;
  en: string;
};

type Row = [id: string, emoji: string, de: string, en: string];

const fruits: Row[] = [
  ['apple', '🍎', 'Apfel', 'Apple'],
  ['pear', '🍐', 'Birne', 'Pear'],
  ['quince', '🍐', 'Quitte', 'Quince'],
  ['banana', '🍌', 'Banane', 'Banana'],
  ['orange', '🍊', 'Orange', 'Orange'],
  ['mandarin', '🍊', 'Mandarine / Clementine', 'Mandarin / Clementine'],
  ['grapefruit', '🍊', 'Grapefruit', 'Grapefruit'],
  ['pomelo', '🍊', 'Pomelo', 'Pomelo'],
  ['lemon', '🍋', 'Zitrone', 'Lemon'],
  ['lime', '🍋‍🟩', 'Limette', 'Lime'],
  ['kumquat', '🍊', 'Kumquat', 'Kumquat'],
  ['strawberry', '🍓', 'Erdbeere', 'Strawberry'],
  ['raspberry', '🫐', 'Himbeere', 'Raspberry'],
  ['blackberry', '🫐', 'Brombeere', 'Blackberry'],
  ['blueberry', '🫐', 'Heidelbeere', 'Blueberry'],
  ['redcurrant', '🍒', 'Johannisbeere (rot)', 'Redcurrant'],
  ['blackcurrant', '🫐', 'Johannisbeere (schwarz)', 'Blackcurrant'],
  ['gooseberry', '🍈', 'Stachelbeere', 'Gooseberry'],
  ['cranberry', '🍒', 'Cranberry / Preiselbeere', 'Cranberry / Lingonberry'],
  ['elderberry', '🫐', 'Holunderbeere', 'Elderberry'],
  ['goji', '🍒', 'Goji-Beere', 'Goji berry'],
  ['aronia', '🫐', 'Aronia', 'Aronia'],
  ['seabuckthorn', '🟠', 'Sanddorn', 'Sea buckthorn'],
  ['cherry', '🍒', 'Kirsche', 'Cherry'],
  ['sourcherry', '🍒', 'Sauerkirsche', 'Sour cherry'],
  ['plum', '🟣', 'Pflaume / Zwetschge', 'Plum'],
  ['mirabelle', '🟡', 'Mirabelle', 'Mirabelle plum'],
  ['apricot', '🍑', 'Aprikose', 'Apricot'],
  ['peach', '🍑', 'Pfirsich', 'Peach'],
  ['nectarine', '🍑', 'Nektarine', 'Nectarine'],
  ['grape', '🍇', 'Weintraube', 'Grape'],
  ['raisin', '🍇', 'Rosine', 'Raisin'],
  ['fig', '🟤', 'Feige', 'Fig'],
  ['date', '🟤', 'Dattel', 'Date'],
  ['watermelon', '🍉', 'Wassermelone', 'Watermelon'],
  ['honeydew', '🍈', 'Honigmelone', 'Honeydew melon'],
  ['cantaloupe', '🍈', 'Cantaloupe / Netzmelone', 'Cantaloupe'],
  ['pineapple', '🍍', 'Ananas', 'Pineapple'],
  ['mango', '🥭', 'Mango', 'Mango'],
  ['papaya', '🟠', 'Papaya', 'Papaya'],
  ['kiwi', '🥝', 'Kiwi', 'Kiwi'],
  ['passionfruit', '🟣', 'Maracuja / Passionsfrucht', 'Passion fruit'],
  ['pomegranate', '🔴', 'Granatapfel', 'Pomegranate'],
  ['lychee', '⚪', 'Litschi', 'Lychee'],
  ['rambutan', '🔴', 'Rambutan', 'Rambutan'],
  ['dragonfruit', '🐉', 'Drachenfrucht / Pitaya', 'Dragon fruit'],
  ['physalis', '🟠', 'Physalis', 'Physalis'],
  ['persimmon', '🟠', 'Kaki / Sharon', 'Persimmon'],
  ['guava', '🍈', 'Guave', 'Guava'],
  ['starfruit', '⭐', 'Sternfrucht / Karambole', 'Star fruit'],
  ['coconut', '🥥', 'Kokosnuss', 'Coconut'],
  ['avocado', '🥑', 'Avocado', 'Avocado'],
  ['olive', '🫒', 'Olive', 'Olive'],
  ['rhubarb', '🌿', 'Rhabarber', 'Rhubarb'],
  ['cactuspear', '🌵', 'Kaktusfeige', 'Prickly pear'],
  ['jackfruit', '🍈', 'Jackfrucht', 'Jackfruit'],
  ['mangosteen', '🟣', 'Mangostan', 'Mangosteen'],
  ['tamarind', '🟤', 'Tamarinde', 'Tamarind'],
  ['plantain', '🍌', 'Kochbanane', 'Plantain'],
  ['medlar', '🟤', 'Mispel', 'Medlar'],
  ['mulberry', '🫐', 'Maulbeere', 'Mulberry'],
  ['acai', '🫐', 'Açaí', 'Açaí'],
  ['loquat', '🟠', 'Wollmispel / Loquat', 'Loquat'],
  ['yuzu', '🍋', 'Yuzu', 'Yuzu'],
];

const vegetables: Row[] = [
  ['tomato', '🍅', 'Tomate', 'Tomato'],
  ['cucumber', '🥒', 'Gurke', 'Cucumber'],
  ['bellpepper', '🫑', 'Paprika', 'Bell pepper'],
  ['chili', '🌶️', 'Chili / Peperoni', 'Chili pepper'],
  ['zucchini', '🥒', 'Zucchini', 'Zucchini'],
  ['eggplant', '🍆', 'Aubergine', 'Eggplant'],
  ['pumpkin', '🎃', 'Kürbis', 'Pumpkin / Squash'],
  ['carrot', '🥕', 'Karotte / Möhre', 'Carrot'],
  ['potato', '🥔', 'Kartoffel', 'Potato'],
  ['sweetpotato', '🍠', 'Süßkartoffel', 'Sweet potato'],
  ['onion', '🧅', 'Zwiebel', 'Onion'],
  ['redonion', '🧅', 'Rote Zwiebel', 'Red onion'],
  ['shallot', '🧅', 'Schalotte', 'Shallot'],
  ['springonion', '🌱', 'Frühlingszwiebel', 'Spring onion'],
  ['leek', '🥬', 'Lauch / Porree', 'Leek'],
  ['garlic', '🧄', 'Knoblauch', 'Garlic'],
  ['wildgarlic', '🌿', 'Bärlauch', 'Wild garlic'],
  ['ginger', '🫚', 'Ingwer', 'Ginger'],
  ['turmeric', '🟠', 'Kurkuma (frisch)', 'Turmeric (fresh)'],
  ['broccoli', '🥦', 'Brokkoli', 'Broccoli'],
  ['cauliflower', '🥦', 'Blumenkohl', 'Cauliflower'],
  ['romanesco', '🥦', 'Romanesco', 'Romanesco'],
  ['whitecabbage', '🥬', 'Weißkohl', 'White cabbage'],
  ['redcabbage', '🟣', 'Rotkohl', 'Red cabbage'],
  ['savoy', '🥬', 'Wirsing', 'Savoy cabbage'],
  ['pointedcabbage', '🥬', 'Spitzkohl', 'Pointed cabbage'],
  ['chinesecabbage', '🥬', 'Chinakohl', 'Napa cabbage'],
  ['pakchoi', '🥬', 'Pak Choi', 'Bok choy'],
  ['kale', '🥬', 'Grünkohl', 'Kale'],
  ['brusselssprouts', '🥬', 'Rosenkohl', 'Brussels sprouts'],
  ['kohlrabi', '🟢', 'Kohlrabi', 'Kohlrabi'],
  ['spinach', '🥬', 'Spinat', 'Spinach'],
  ['chard', '🥬', 'Mangold', 'Swiss chard'],
  ['iceberg', '🥬', 'Eisbergsalat', 'Iceberg lettuce'],
  ['lettuce', '🥬', 'Kopfsalat', 'Butter lettuce'],
  ['romaine', '🥬', 'Römersalat', 'Romaine lettuce'],
  ['lambslettuce', '🥬', 'Feldsalat', "Lamb's lettuce"],
  ['rocket', '🥬', 'Rucola', 'Rocket / Arugula'],
  ['radicchio', '🥬', 'Radicchio', 'Radicchio'],
  ['endive', '🥬', 'Endivie / Chicorée', 'Endive / Chicory'],
  ['frisee', '🥬', 'Frisée / Lollo', 'Frisée / Lollo'],
  ['cress', '🌱', 'Kresse', 'Cress'],
  ['watercress', '🌱', 'Brunnenkresse', 'Watercress'],
  ['asparaguswhite', '🌱', 'Spargel (weiß)', 'White asparagus'],
  ['asparagusgreen', '🌱', 'Spargel (grün)', 'Green asparagus'],
  ['celeriac', '🥔', 'Knollensellerie', 'Celeriac'],
  ['celery', '🥬', 'Staudensellerie', 'Celery'],
  ['fennel', '🌿', 'Fenchel', 'Fennel'],
  ['beetroot', '🟣', 'Rote Bete', 'Beetroot'],
  ['radish', '🔴', 'Radieschen', 'Radish'],
  ['blackradish', '⚪', 'Rettich', 'Daikon / White radish'],
  ['parsnip', '🥕', 'Pastinake', 'Parsnip'],
  ['parsleyroot', '🥕', 'Petersilienwurzel', 'Parsley root'],
  ['turnip', '⚪', 'Steckrübe / Rübe', 'Turnip / Rutabaga'],
  ['salsify', '🥕', 'Schwarzwurzel', 'Salsify'],
  ['jerusalemartichoke', '🥔', 'Topinambur', 'Jerusalem artichoke'],
  ['horseradish', '⚪', 'Meerrettich', 'Horseradish'],
  ['artichoke', '🌿', 'Artischocke', 'Artichoke'],
  ['corn', '🌽', 'Mais', 'Corn'],
  ['peas', '🫛', 'Erbsen', 'Peas'],
  ['snowpeas', '🫛', 'Zuckerschoten', 'Snow peas'],
  ['greenbeans', '🫛', 'Grüne Bohnen', 'Green beans'],
  ['broadbeans', '🫛', 'Dicke Bohnen', 'Broad beans'],
  ['edamame', '🫛', 'Edamame', 'Edamame'],
  ['beansprouts', '🌱', 'Sojasprossen', 'Bean sprouts'],
  ['okra', '🌿', 'Okra', 'Okra'],
  ['champignon', '🍄', 'Champignon', 'Button mushroom'],
  ['brownmushroom', '🍄', 'Braune Champignons', 'Cremini mushroom'],
  ['oystermushroom', '🍄', 'Austernpilz', 'Oyster mushroom'],
  ['shiitake', '🍄', 'Shiitake', 'Shiitake'],
  ['chanterelle', '🍄', 'Pfifferling', 'Chanterelle'],
  ['porcini', '🍄', 'Steinpilz', 'Porcini'],
  ['kingoyster', '🍄', 'Kräuterseitling', 'King oyster mushroom'],
  ['enoki', '🍄', 'Enoki', 'Enoki'],
  ['cherrytomato', '🍅', 'Cherrytomate', 'Cherry tomato'],
  ['sauerkraut', '🥬', 'Sauerkraut', 'Sauerkraut'],
  ['pickle', '🥒', 'Essiggurke', 'Pickled gherkin'],
  ['butternut', '🎃', 'Butternut-Kürbis', 'Butternut squash'],
  ['hokkaido', '🎃', 'Hokkaido-Kürbis', 'Red kuri squash'],
  ['yam', '🍠', 'Yamswurzel', 'Yam'],
  ['cassava', '🥔', 'Maniok', 'Cassava'],
  ['bambooshoots', '🎋', 'Bambussprossen', 'Bamboo shoots'],
  ['seaweed', '🌊', 'Algen (Nori, Wakame)', 'Seaweed (nori, wakame)'],
  ['palmhearts', '🌴', 'Palmherzen', 'Hearts of palm'],
  ['purslane', '🌱', 'Portulak', 'Purslane'],
  ['nettle', '🌿', 'Brennnessel', 'Nettle'],
  ['dandelion', '🌼', 'Löwenzahn', 'Dandelion greens'],
  ['microgreens', '🌱', 'Microgreens', 'Microgreens'],
];

function build(rows: Row[], category: Category): CatalogItem[] {
  return rows.map(([id, emoji, de, en]) => ({ id, category, emoji, de, en }));
}

export const CATALOG: CatalogItem[] = [...build(fruits, 'fruit'), ...build(vegetables, 'vegetable')];

const byId = new Map(CATALOG.map((item) => [item.id, item]));

export function getCatalogItem(id: string): CatalogItem | undefined {
  return byId.get(id);
}

export const CUSTOM_PREFIX = 'custom:';

export function normalizeName(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Regional names, synonyms and common plurals so searches like "Blaubeere" or "Marille" find the item. */
const ALIASES: Record<string, string[]> = {
  apple: ['Äpfel'],
  pear: ['Birnen'],
  banana: ['Bananen'],
  orange: ['Apfelsine', 'Orangen'],
  mandarin: ['Klementine', 'Satsuma', 'Tangerine', 'Mandarinen'],
  grapefruit: ['Pampelmuse'],
  lemon: ['Zitronen'],
  lime: ['Limone', 'Limetten'],
  strawberry: ['Erdbeeren'],
  raspberry: ['Himbeeren'],
  blackberry: ['Brombeeren'],
  blueberry: ['Blaubeere', 'Bickbeere', 'Heidelbeeren', 'Blaubeeren', 'Bilberry'],
  redcurrant: ['Rote Johannisbeere', 'Ribisel', 'Träuble', 'Johannisbeeren'],
  blackcurrant: ['Schwarze Johannisbeere', 'Cassis'],
  gooseberry: ['Stachelbeeren'],
  cranberry: ['Preiselbeeren', 'Moosbeere'],
  elderberry: ['Holunder', 'Holler', 'Fliederbeere'],
  goji: ['Gojibeere', 'Bocksdorn'],
  aronia: ['Apfelbeere', 'Chokeberry'],
  seabuckthorn: ['Sanddornbeere'],
  cherry: ['Süßkirsche', 'Kirschen'],
  sourcherry: ['Weichsel', 'Schattenmorelle', 'Amarenakirsche'],
  plum: ['Zwetschke', 'Zwetsche', 'Quetsche', 'Pflaumen', 'Zwetschgen', 'Damson'],
  mirabelle: ['Mirabellen'],
  apricot: ['Marille', 'Aprikosen', 'Marillen'],
  peach: ['Pfirsiche', 'Weinbergpfirsich'],
  nectarine: ['Nektarinen'],
  grape: ['Traube', 'Trauben', 'Weintrauben', 'Weinbeere'],
  raisin: ['Sultanine', 'Korinthe', 'Rosinen'],
  fig: ['Feigen'],
  date: ['Datteln'],
  honeydew: ['Galiamelone', 'Galia'],
  cantaloupe: ['Zuckermelone', 'Charentais'],
  kiwi: ['Kiwifrucht', 'Kiwibeere', 'Kiwis'],
  passionfruit: ['Grenadilla', 'Passionfruit'],
  lychee: ['Lychee', 'Litchi'],
  dragonfruit: ['Pitahaya'],
  physalis: ['Kapstachelbeere', 'Andenbeere', 'Cape gooseberry', 'Golden berry'],
  persimmon: ['Sharonfrucht', 'Khaki', 'Kakifrucht'],
  guava: ['Guajave', 'Guaven'],
  starfruit: ['Karambola'],
  coconut: ['Kokos'],
  avocado: ['Avocados'],
  olive: ['Oliven'],
  cactuspear: ['Feigenkaktus'],
  mulberry: ['Maulbeeren'],
  loquat: ['Japanische Mispel'],
  tomato: ['Paradeiser', 'Tomaten'],
  cucumber: ['Salatgurke', 'Schlangengurke', 'Gurken'],
  bellpepper: ['Paprikaschote', 'Gemüsepaprika'],
  chili: ['Chilischote', 'Pfefferoni', 'Jalapeño', 'Peperoncini'],
  zucchini: ['Zucchetti', 'Courgette'],
  eggplant: ['Melanzani', 'Eierfrucht', 'Auberginen'],
  pumpkin: ['Kürbisse'],
  carrot: ['Mohrrübe', 'Gelbe Rübe', 'Rüebli', 'Karotten', 'Möhren'],
  potato: ['Erdapfel', 'Erdäpfel', 'Grumbeere', 'Kartoffeln'],
  sweetpotato: ['Batate', 'Süßkartoffeln'],
  onion: ['Gemüsezwiebel', 'Zwiebeln'],
  shallot: ['Schalotten'],
  springonion: ['Lauchzwiebel', 'Schlotten', 'Scallion', 'Green onion'],
  wildgarlic: ['Ramsons'],
  cauliflower: ['Karfiol'],
  whitecabbage: ['Weißkraut', 'Kraut', 'Cabbage'],
  redcabbage: ['Blaukraut', 'Rotkraut', 'Blaukohl'],
  savoy: ['Wirsingkohl'],
  pointedcabbage: ['Spitzkraut'],
  chinesecabbage: ['Pekingkohl'],
  pakchoi: ['Pak Choy', 'Bok Choi', 'Pok Choi'],
  kale: ['Braunkohl', 'Krauskohl'],
  brusselssprouts: ['Kohlsprossen', 'Sprossenkohl'],
  spinach: ['Blattspinat', 'Babyspinat'],
  chard: ['Krautstiel'],
  lettuce: ['Blattsalat', 'Häuptelsalat'],
  romaine: ['Romanasalat', 'Lattich'],
  lambslettuce: ['Rapunzel', 'Nüsslisalat', 'Vogerlsalat', 'Ackersalat'],
  rocket: ['Rauke', 'Rukola'],
  endive: ['Chicoree', 'Endiviensalat'],
  frisee: ['Lollo Rosso', 'Lollo Bianco'],
  cress: ['Gartenkresse'],
  asparaguswhite: ['Spargel', 'Weißer Spargel'],
  asparagusgreen: ['Grünspargel', 'Grüner Spargel'],
  celeriac: ['Sellerie', 'Sellerieknolle'],
  celery: ['Stangensellerie', 'Bleichsellerie'],
  beetroot: ['Rote Rübe', 'Rote Beete', 'Randen', 'Rande'],
  radish: ['Radiesle'],
  blackradish: ['Daikon', 'Weißer Rettich'],
  turnip: ['Kohlrübe', 'Wruke', 'Mairübe', 'Teltower Rübchen', 'Rutabaga'],
  jerusalemartichoke: ['Erdbirne', 'Sunchoke'],
  horseradish: ['Kren'],
  artichoke: ['Artischocken'],
  corn: ['Zuckermais', 'Maiskolben', 'Sweetcorn'],
  peas: ['Erbse'],
  snowpeas: ['Zuckererbsen', 'Kaiserschoten', 'Sugar snap'],
  greenbeans: ['Prinzessbohnen', 'Fisolen', 'Buschbohnen', 'Stangenbohnen', 'Brechbohnen'],
  broadbeans: ['Saubohnen', 'Ackerbohnen', 'Puffbohnen', 'Fava'],
  beansprouts: ['Mungbohnensprossen'],
  champignon: ['Champignons', 'Mushroom'],
  oystermushroom: ['Austernseitling'],
  chanterelle: ['Eierschwammerl', 'Pfifferlinge', 'Rehling'],
  porcini: ['Herrenpilz', 'Steinpilze'],
  cherrytomato: ['Kirschtomate', 'Cocktailtomate', 'Datteltomate', 'Cherrytomaten'],
  pickle: ['Gewürzgurke', 'Cornichon', 'Gherkin'],
  yam: ['Yams'],
  cassava: ['Yuca', 'Kassava'],
  seaweed: ['Nori', 'Wakame', 'Kombu', 'Seetang'],
  palmhearts: ['Palmenherzen'],
  dandelion: ['Pusteblume'],
};

/** All normalized names an item can be found by (each part of "A / B" counts separately). */
const searchTerms = new Map(
  CATALOG.map((item) => {
    const names = [item.de, item.en, ...item.de.split('/'), ...item.en.split('/'), ...(ALIASES[item.id] ?? [])];
    return [item.id, [...new Set(names.map(normalizeName).filter(Boolean))]];
  }),
);

function termMatches(term: string, query: string): boolean {
  if (term.includes(query)) return true;
  // Tolerate plural endings, e.g. "heidelbeeren" → "heidelbeere".
  return term.length >= 4 && query.startsWith(term) && query.length - term.length <= 2;
}

/** Catalog items matching a free-text query in either language, including synonyms. */
export function searchCatalog(query: string): CatalogItem[] {
  const normalized = normalizeName(query);
  if (!normalized) return [];
  return CATALOG.filter((item) => searchTerms.get(item.id)!.some((term) => termMatches(term, normalized)));
}

/** Item id for a user-entered name; maps to a catalog item if the name matches one. */
export function itemIdForCustomName(name: string): string {
  const normalized = normalizeName(name);
  const match = CATALOG.find((item) => searchTerms.get(item.id)!.includes(normalized));
  return match ? match.id : `${CUSTOM_PREFIX}${normalized}`;
}

export function displayName(
  item: { item_id: string; item_name?: string | null },
  locale: 'de' | 'en',
): { emoji: string; name: string } {
  const catalogItem = getCatalogItem(item.item_id);
  if (catalogItem) return { emoji: catalogItem.emoji, name: catalogItem[locale] };
  return { emoji: '✨', name: item.item_name ?? item.item_id.replace(CUSTOM_PREFIX, '') };
}
