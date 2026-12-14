import { CATALOG, getCatalogItem, itemIdForCustomName, searchCatalog } from './catalog';

describe('catalog', () => {
  it('has unique ids', () => {
    expect(new Set(CATALOG.map((item) => item.id)).size).toBe(CATALOG.length);
  });

  it('includes parsley', () => {
    expect(itemIdForCustomName('Petersilie')).toBe('parsley');
    expect(itemIdForCustomName('Gartenpetersilie')).toBe('parsley');
  });

  it('includes coriander as a vegetable and maps its synonyms', () => {
    expect(getCatalogItem('coriander')).toMatchObject({
      category: 'vegetable',
      de: 'Koriander',
      en: 'Coriander',
    });
    expect(itemIdForCustomName('Cilantro')).toBe('coriander');
    expect(itemIdForCustomName('Koriandergrün')).toBe('coriander');
  });

  it('includes chicory as a separate vegetable and maps its alternate spelling', () => {
    expect(getCatalogItem('chicory')).toMatchObject({
      category: 'vegetable',
      de: 'Chicorée',
      en: 'Chicory',
    });
    expect(itemIdForCustomName('Chicoree')).toBe('chicory');
    expect(itemIdForCustomName('Witloof')).toBe('chicory');
    expect(searchCatalog('Chicorée').map((item) => item.id)).toEqual(['chicory']);
  });

  it('merges red and black currants under one item', () => {
    expect(CATALOG.filter((item) => item.de === 'Johannisbeere')).toHaveLength(1);
    expect(itemIdForCustomName('Rote Johannisbeere')).toBe('redcurrant');
    expect(itemIdForCustomName('Schwarze Johannisbeere')).toBe('redcurrant');
    expect(itemIdForCustomName('Blackcurrant')).toBe('redcurrant');
    expect(getCatalogItem('blackcurrant')?.id).toBe('redcurrant');
  });

  it('groups mushroom varieties into one catalog item', () => {
    expect(CATALOG.filter((item) => item.category === 'vegetable' && item.de === 'Pilze')).toHaveLength(1);
    expect(itemIdForCustomName('Champignon')).toBe('mushrooms');
    expect(itemIdForCustomName('Eierschwammerl')).toBe('mushrooms');
    expect(itemIdForCustomName('Enoki')).toBe('mushrooms');
    expect(getCatalogItem('shiitake')?.id).toBe('mushrooms');
    expect(searchCatalog('Mushroom').map((item) => item.id)).toEqual(['mushrooms']);
  });

  it('removes requested fruit and vegetable items', () => {
    const removedIds = [
      'kumquat',
      'goji',
      'cranberry',
      'seabuckthorn',
      'turmeric',
      'yam',
      'palmhearts',
      'nettle',
      'dandelion',
      'cassava',
      'sauerkraut',
    ];

    expect(CATALOG.map((item) => item.id)).not.toEqual(expect.arrayContaining(removedIds));
  });

  it('adds Romanesco as a separate catalog item', () => {
    expect(itemIdForCustomName('Romanesco')).toBe('romanesco');
    expect(searchCatalog('Romanesco').map((item) => item.id)).toEqual(['romanesco']);
  });

  it('uses a general algae label while keeping varieties searchable', () => {
    expect(getCatalogItem('seaweed')?.de).toBe('Algen');
    expect(getCatalogItem('seaweed')?.en).toBe('Seaweed');
    expect(itemIdForCustomName('Nori')).toBe('seaweed');
    expect(itemIdForCustomName('Wakame')).toBe('seaweed');
  });

  it('uses short display names while retaining the other names as search aliases', () => {
    expect(getCatalogItem('mandarin')?.de).toBe('Mandarine');
    expect(getCatalogItem('passionfruit')?.de).toBe('Maracuja');
    expect(getCatalogItem('plum')?.de).toBe('Pflaume');
    expect(getCatalogItem('starfruit')?.de).toBe('Sternfrucht');
    expect(itemIdForCustomName('Clementine')).toBe('mandarin');
    expect(itemIdForCustomName('Passionsfrucht')).toBe('passionfruit');
    expect(itemIdForCustomName('Zwetschge')).toBe('plum');
    expect(itemIdForCustomName('Karambole')).toBe('starfruit');
  });

  it('removes requested fruit and displays dragon fruit by its main name', () => {
    expect(CATALOG.map((item) => item.id)).not.toEqual(
      expect.arrayContaining(['cactuspear', 'guava', 'medlar', 'loquat', 'jackfruit']),
    );
    expect(getCatalogItem('dragonfruit')?.de).toBe('Drachenfrucht');
  });

  it('consolidates varieties under their main catalog items', () => {
    expect(itemIdForCustomName('Hokkaido-Kürbis')).toBe('pumpkin');
    expect(itemIdForCustomName('Butternut-Kürbis')).toBe('pumpkin');
    expect(itemIdForCustomName('Sauerkirsche')).toBe('cherry');
    expect(itemIdForCustomName('Nektarine')).toBe('peach');
    expect(itemIdForCustomName('Kirschtomate')).toBe('tomato');
    expect(itemIdForCustomName('Rote Zwiebel')).toBe('onion');
  });

  it('excludes removed catalog items', () => {
    const removedIds = [
      'acai',
      'elderberry',
      'plantain',
      'mangosteen',
      'raisin',
      'rambutan',
      'tamarind',
      'yuzu',
      'enoki',
      'pickle',
      'microgreens',
    ];

    expect(CATALOG.map((item) => item.id)).not.toEqual(expect.arrayContaining(removedIds));
  });

  it('maps custom names matching a catalog item to that item', () => {
    expect(itemIdForCustomName('  Süßkartoffel ')).toBe('sweetpotato');
    expect(itemIdForCustomName('apple')).toBe('apple');
  });

  it('creates normalized ids for unknown varieties', () => {
    expect(itemIdForCustomName('Schwarzer Rettich!')).toBe('custom:schwarzer-rettich');
    expect(itemIdForCustomName('schwarzer  rettich')).toBe('custom:schwarzer-rettich');
  });

  it('maps synonyms and name parts to catalog items', () => {
    expect(itemIdForCustomName('Blaubeere')).toBe('blueberry');
    expect(itemIdForCustomName('Marille')).toBe('apricot');
    expect(itemIdForCustomName('Clementine')).toBe('mandarin');
  });

  it('searches across both categories, languages, synonyms and plurals', () => {
    const ids = (q: string) => searchCatalog(q).map((item) => item.id);
    expect(ids('Heidelbeere')).toContain('blueberry');
    expect(ids('heidelbeeren')).toContain('blueberry');
    expect(ids('Blaubeere')).toContain('blueberry');
    expect(ids('Karfiol')).toEqual(['cauliflower']);
    expect(ids('Blaukraut')).toEqual(['redcabbage']);
    expect(ids('')).toEqual([]);
  });
});
