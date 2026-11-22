import { CATALOG, itemIdForCustomName, searchCatalog } from './catalog';

describe('catalog', () => {
  it('has unique ids', () => {
    expect(new Set(CATALOG.map((item) => item.id)).size).toBe(CATALOG.length);
  });

  it('includes parsley', () => {
    expect(itemIdForCustomName('Petersilie')).toBe('parsley');
    expect(itemIdForCustomName('Gartenpetersilie')).toBe('parsley');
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
