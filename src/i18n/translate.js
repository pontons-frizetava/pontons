// Merges an LV source array/object with the current language's override map. LV stays the
// source of truth for ids, prices, durations, images and icons — overrides only ever touch text.
// `map` is the override map for the CURRENT language (or null/undefined when none applies, e.g.
// lv itself, or a language without an override map yet).
export function translateList(lvList, map, lang) {
  if (lang === 'lv' || !map) return lvList
  return lvList.map((item) => ({ ...item, ...(map[item.id] || {}) }))
}

export function translateCategories(categories, map, lang) {
  if (lang === 'lv' || !map) return categories
  return categories.map((category) => {
    const override = map[category.id] || {}
    return {
      ...category,
      ...override,
      promo: override.promo ? { ...category.promo, ...override.promo } : category.promo,
      services: category.services.map((service) => ({
        ...service,
        ...(override.services?.[service.id] || {}),
      })),
    }
  })
}
