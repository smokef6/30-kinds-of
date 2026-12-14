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
  ['mandarin', '🍊', 'Mandarine', 'Mandarin'],
  ['grapefruit', '🍊', 'Grapefruit', 'Grapefruit'],
  ['pomelo', '🍊', 'Pomelo', 'Pomelo'],
  ['lemon', '🍋', 'Zitrone', 'Lemon'],
  ['lime', '🍋‍🟩', 'Limette', 'Lime'],
  ['strawberry', '🍓', 'Erdbeere', 'Strawberry'],
  ['raspberry', '🫐', 'Himbeere', 'Raspberry'],
  ['blackberry', '🫐', 'Brombeere', 'Blackberry'],
  ['blueberry', '🫐', 'Heidelbeere', 'Blueberry'],
  ['redcurrant', '🍒', 'Johannisbeere', 'Currant'],
  ['gooseberry', '🍈', 'Stachelbeere', 'Gooseberry'],
  ['aronia', '🫐', 'Aronia', 'Aronia'],
  ['cherry', '🍒', 'Kirsche', 'Cherry'],
  ['plum', '🟣', 'Pflaume', 'Plum'],
  ['apricot', '🍑', 'Aprikose', 'Apricot'],
  ['peach', '🍑', 'Pfirsich', 'Peach'],
  ['grape', '🍇', 'Weintraube', 'Grape'],
  ['fig', '🟤', 'Feige', 'Fig'],
  ['date', '🟤', 'Dattel', 'Date'],
  ['watermelon', '🍉', 'Wassermelone', 'Watermelon'],
  ['melon', '🍈', 'Melone', 'Melon'],
  ['pineapple', '🍍', 'Ananas', 'Pineapple'],
  ['mango', '🥭', 'Mango', 'Mango'],
  ['papaya', '🟠', 'Papaya', 'Papaya'],
  ['kiwi', '🥝', 'Kiwi', 'Kiwi'],
  ['passionfruit', '🟣', 'Maracuja', 'Passion fruit'],
  ['pomegranate', '🔴', 'Granatapfel', 'Pomegranate'],
  ['lychee', '⚪', 'Litschi', 'Lychee'],
  ['dragonfruit', '🐉', 'Drachenfrucht', 'Dragon fruit'],
  ['physalis', '🟠', 'Physalis', 'Physalis'],
  ['persimmon', '🟠', 'Kaki / Sharon', 'Persimmon'],
  ['starfruit', '⭐', 'Sternfrucht', 'Star fruit'],
  ['coconut', '🥥', 'Kokosnuss', 'Coconut'],
  ['avocado', '🥑', 'Avocado', 'Avocado'],
  ['olive', '🫒', 'Olive', 'Olive'],
  ['rhubarb', '🌿', 'Rhabarber', 'Rhubarb'],
  ['mulberry', '🫐', 'Maulbeere', 'Mulberry'],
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
  ['leek', '🥬', 'Lauch / Porree', 'Leek'],
  ['garlic', '🧄', 'Knoblauch', 'Garlic'],
  ['wildgarlic', '🌿', 'Bärlauch', 'Wild garlic'],
  ['ginger', '🫚', 'Ingwer', 'Ginger'],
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
  ['lettuce', '🥬', 'Kopfsalat', 'Butter lettuce'],
  ['chicory', '🥬', 'Chicorée', 'Chicory'],
  ['cress', '🌱', 'Kresse', 'Cress'],
  ['watercress', '🌱', 'Brunnenkresse', 'Watercress'],
  ['parsley', '🌿', 'Petersilie', 'Parsley'],
  ['coriander', '🌿', 'Koriander', 'Coriander'],
  ['asparagus', '🌱', 'Spargel', 'Asparagus'],
  ['celery', '🥬', 'Sellerie', 'Celery'],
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
  ['greenbeans', '🫛', 'Grüne Bohnen', 'Green beans'],
  ['broadbeans', '🫛', 'Dicke Bohnen', 'Broad beans'],
  ['edamame', '🫛', 'Edamame', 'Edamame'],
  ['beansprouts', '🌱', 'Sojasprossen', 'Bean sprouts'],
  ['okra', '🌿', 'Okra', 'Okra'],
  ['mushrooms', '🍄', 'Pilze', 'Mushrooms'],
  ['bambooshoots', '🎋', 'Bambussprossen', 'Bamboo shoots'],
  ['seaweed', '🌊', 'Algen', 'Seaweed'],
  ['purslane', '🌱', 'Portulak', 'Purslane'],
];

function build(rows: Row[], category: Category): CatalogItem[] {
  return rows.map(([id, emoji, de, en]) => ({ id, category, emoji, de, en }));
}

export const CATALOG: CatalogItem[] = [...build(fruits, 'fruit'), ...build(vegetables, 'vegetable')];

const byId = new Map(CATALOG.map((item) => [item.id, item]));
const legacyIds: Record<string, string> = {
  blackcurrant: 'redcurrant',
  champignon: 'mushrooms',
  brownmushroom: 'mushrooms',
  oystermushroom: 'mushrooms',
  shiitake: 'mushrooms',
  chanterelle: 'mushrooms',
  porcini: 'mushrooms',
  kingoyster: 'mushrooms',
  enoki: 'mushrooms',
};

export function getCatalogItem(id: string): CatalogItem | undefined {
  return byId.get(legacyIds[id] ?? id);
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
  mandarin: ['Clementine', 'Klementine', 'Satsuma', 'Tangerine', 'Mandarinen'],
  grapefruit: ['Pampelmuse'],
  lemon: ['Zitronen'],
  lime: ['Limone', 'Limetten'],
  strawberry: ['Erdbeeren'],
  raspberry: ['Himbeeren'],
  blackberry: ['Brombeeren'],
  blueberry: ['Blaubeere', 'Bickbeere', 'Heidelbeeren', 'Blaubeeren', 'Bilberry'],
  redcurrant: [
    'Rote Johannisbeere',
    'Schwarze Johannisbeere',
    'Redcurrant',
    'Blackcurrant',
    'Ribisel',
    'Träuble',
    'Johannisbeeren',
    'Cassis',
  ],
  gooseberry: ['Stachelbeeren'],
  aronia: ['Apfelbeere', 'Chokeberry'],
  cherry: ['Süßkirsche', 'Sauerkirsche', 'Weichsel', 'Schattenmorelle', 'Amarenakirsche', 'Kirschen'],
  plum: ['Zwetschge', 'Zwetschke', 'Zwetsche', 'Quetsche', 'Pflaumen', 'Zwetschgen', 'Damson', 'Mirabelle', 'Mirabellen'],
  apricot: ['Marille', 'Aprikosen', 'Marillen'],
  peach: ['Pfirsiche', 'Weinbergpfirsich', 'Nektarine', 'Nektarinen'],
  grape: ['Traube', 'Trauben', 'Weintrauben', 'Weinbeere'],
  fig: ['Feigen'],
  date: ['Datteln'],
  melon: ['Honigmelone', 'Galiamelone', 'Galia', 'Cantaloupe', 'Zuckermelone', 'Charentais', 'Netzmelone'],
  kiwi: ['Kiwifrucht', 'Kiwibeere', 'Kiwis'],
  passionfruit: ['Passionsfrucht', 'Grenadilla', 'Passionfruit'],
  lychee: ['Lychee', 'Litchi'],
  dragonfruit: ['Pitahaya'],
  physalis: ['Kapstachelbeere', 'Andenbeere', 'Cape gooseberry', 'Golden berry'],
  persimmon: ['Sharonfrucht', 'Khaki', 'Kakifrucht'],
  starfruit: ['Karambole', 'Karambola'],
  coconut: ['Kokos'],
  avocado: ['Avocados'],
  olive: ['Oliven'],
  mulberry: ['Maulbeeren'],
  tomato: ['Paradeiser', 'Tomaten', 'Kirschtomate', 'Cocktailtomate', 'Datteltomate', 'Cherrytomaten'],
  cucumber: ['Salatgurke', 'Schlangengurke', 'Gurken'],
  bellpepper: ['Paprikaschote', 'Gemüsepaprika'],
  chili: ['Chilischote', 'Pfefferoni', 'Jalapeño', 'Peperoncini'],
  zucchini: ['Zucchetti', 'Courgette'],
  eggplant: ['Melanzani', 'Eierfrucht', 'Auberginen'],
  pumpkin: ['Kürbisse', 'Hokkaido-Kürbis', 'Red kuri squash', 'Butternut-Kürbis', 'Butternut squash'],
  carrot: ['Mohrrübe', 'Gelbe Rübe', 'Rüebli', 'Karotten', 'Möhren'],
  potato: ['Erdapfel', 'Erdäpfel', 'Grumbeere', 'Kartoffeln'],
  sweetpotato: ['Batate', 'Süßkartoffeln'],
  onion: ['Gemüsezwiebel', 'Zwiebeln', 'Rote Zwiebel', 'Schalotte', 'Schalotten', 'Frühlingszwiebel', 'Lauchzwiebel', 'Schlotten', 'Scallion', 'Green onion'],
  wildgarlic: ['Ramsons'],
  cauliflower: ['Karfiol'],
  romanesco: ['Romanesco-Kohl'],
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
  lettuce: ['Blattsalat', 'Häuptelsalat', 'Eisbergsalat', 'Romanasalat', 'Lattich', 'Feldsalat', 'Rapunzel', 'Nüsslisalat', 'Vogerlsalat', 'Ackersalat', 'Rucola', 'Rauke', 'Radicchio', 'Endiviensalat', 'Frisée', 'Lollo Rosso', 'Lollo Bianco'],
  chicory: ['Chicoree', 'Witloof', 'Brüsseler Chicorée'],
  cress: ['Gartenkresse'],
  parsley: ['Petersilie glatt', 'Petersilie kraus', 'Gartenpetersilie'],
  coriander: ['Cilantro', 'Koriandergrün'],
  celery: ['Sellerie', 'Sellerieknolle', 'Knollensellerie', 'Stangensellerie', 'Bleichsellerie'],
  beetroot: ['Rote Rübe', 'Rote Beete', 'Randen', 'Rande'],
  radish: ['Radiesle'],
  blackradish: ['Daikon', 'Weißer Rettich'],
  turnip: ['Kohlrübe', 'Wruke', 'Mairübe', 'Teltower Rübchen', 'Rutabaga'],
  jerusalemartichoke: ['Erdbirne', 'Sunchoke'],
  horseradish: ['Kren'],
  artichoke: ['Artischocken'],
  corn: ['Zuckermais', 'Maiskolben', 'Sweetcorn'],
  peas: ['Erbse', 'Zuckererbsen', 'Zuckerschoten', 'Kaiserschoten', 'Sugar snap'],
  greenbeans: ['Prinzessbohnen', 'Fisolen', 'Buschbohnen', 'Stangenbohnen', 'Brechbohnen'],
  broadbeans: ['Saubohnen', 'Ackerbohnen', 'Puffbohnen', 'Fava'],
  beansprouts: ['Mungbohnensprossen'],
  mushrooms: [
    'Pilz',
    'Champignon',
    'Champignons',
    'Braune Champignons',
    'Button mushroom',
    'Cremini mushroom',
    'Mushroom',
    'Austernpilz',
    'Austernseitling',
    'Oyster mushroom',
    'Shiitake',
    'Pfifferling',
    'Pfifferlinge',
    'Eierschwammerl',
    'Rehling',
    'Chanterelle',
    'Steinpilz',
    'Steinpilze',
    'Herrenpilz',
    'Porcini',
    'Kräuterseitling',
    'King oyster mushroom',
    'Enoki',
  ],
  seaweed: ['Nori', 'Wakame', 'Kombu', 'Seetang'],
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
