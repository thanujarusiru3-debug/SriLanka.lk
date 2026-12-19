import { DESTINATIONS } from '../data/destinations';
import {
  CULTURE_ITEMS,
  ECONOMY_ITEMS,
  FOOD_ITEMS,
  HISTORY_MILESTONES,
  WILDLIFE_ITEMS,
} from '../data/encyclopedia';
import { PROVINCES } from '../data/geography';
import {
  Destination,
  DestinationCategory,
  District,
  HistoryEraGroup,
  HistoryMilestone,
  Language,
  LocalizedText,
  Province,
  SearchResultItem,
} from '../types/srilanka';

export function getText(text: LocalizedText, lang: Language): string {
  return text[lang];
}

export function getAllDistricts(provinces: Province[] = PROVINCES): District[] {
  return provinces.flatMap((province) => province.districts);
}

export function getProvinceById(
  provinceId: string,
  provinces: Province[] = PROVINCES
): Province | undefined {
  return provinces.find((province) => province.id === provinceId);
}

export function filterDestinations(
  destinations: Destination[],
  category: DestinationCategory
): Destination[] {
  if (category === 'all') return destinations;
  return destinations.filter((dest) => dest.category === category);
}

export function filterHistoryMilestones(
  milestones: HistoryMilestone[],
  group: HistoryEraGroup
): HistoryMilestone[] {
  if (group === 'all') return milestones;
  return milestones.filter((item) => item.group === group);
}

export function formatStatValue(value: number, suffix: string, decimals = 0): string {
  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString('en-US');
  return `${formatted}${suffix}`;
}

export function searchCatalog(query: string, limit = 14): SearchResultItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  const matchesText = (fields: Array<string | undefined>): boolean =>
    fields.some((field) => (field ?? '').toLowerCase().includes(normalized));

  const results: SearchResultItem[] = [];

  for (const dest of DESTINATIONS) {
    if (
      matchesText([
        dest.name.en,
        dest.name.si,
        dest.location.en,
        dest.location.si,
        dest.summary.en,
        dest.summary.si,
      ])
    ) {
      results.push({
        id: `dest-${dest.id}`,
        type: 'destination',
        title: dest.name,
        subtitle: dest.location,
        sectionId: 'tourism',
        targetId: dest.id,
      });
    }
  }

  for (const prov of PROVINCES) {
    if (
      matchesText([
        prov.name.en,
        prov.name.si,
        prov.capital.en,
        prov.capital.si,
        prov.summary.en,
        prov.summary.si,
      ])
    ) {
      results.push({
        id: `prov-${prov.id}`,
        type: 'province',
        title: prov.name,
        subtitle: {
          si: `අගනුවර: ${prov.capital.si} · දිස්ත්‍රික්ක ${prov.districts.length}`,
          en: `Capital: ${prov.capital.en} · ${prov.districts.length} districts`,
        },
        sectionId: 'provinces',
        targetId: prov.id,
      });
    }

    for (const dist of prov.districts) {
      if (
        matchesText([
          dist.name.en,
          dist.name.si,
          dist.capital.en,
          dist.capital.si,
          ...dist.mainCities.en,
          ...dist.mainCities.si,
          ...dist.attractions.en,
          ...dist.attractions.si,
        ])
      ) {
        results.push({
          id: `dist-${dist.id}`,
          type: 'district',
          title: dist.name,
          subtitle: prov.name,
          sectionId: 'provinces',
          targetId: `${prov.id}:${dist.id}`,
        });
      }
    }
  }

  for (const era of HISTORY_MILESTONES) {
    if (
      matchesText([
        era.title.en,
        era.title.si,
        era.period,
        era.summary.en,
        era.summary.si,
      ])
    ) {
      results.push({
        id: `hist-${era.id}`,
        type: 'history',
        title: era.title,
        subtitle: { si: era.period, en: era.period },
        sectionId: 'history',
        targetId: era.id,
      });
    }
  }

  for (const item of CULTURE_ITEMS) {
    if (
      matchesText([
        item.title.en,
        item.title.si,
        item.subtitle.en,
        item.subtitle.si,
        item.description.en,
        item.description.si,
      ])
    ) {
      results.push({
        id: `cult-${item.id}`,
        type: 'culture',
        title: item.title,
        subtitle: item.timing,
        sectionId: 'culture',
        targetId: item.id,
      });
    }
  }

  for (const food of FOOD_ITEMS) {
    if (
      matchesText([
        food.title.en,
        food.title.si,
        food.sinhalaNative,
        food.description.en,
        food.description.si,
      ])
    ) {
      results.push({
        id: `food-${food.id}`,
        type: 'food',
        title: food.title,
        subtitle: food.origin,
        sectionId: 'food',
        targetId: food.id,
      });
    }
  }

  for (const wild of WILDLIFE_ITEMS) {
    if (
      matchesText([
        wild.title.en,
        wild.title.si,
        wild.scientificOrMeta,
        wild.location.en,
        wild.location.si,
      ])
    ) {
      results.push({
        id: `wild-${wild.id}`,
        type: 'wildlife',
        title: wild.title,
        subtitle: wild.location,
        sectionId: 'wildlife',
        targetId: wild.id,
      });
    }
  }

  for (const econ of ECONOMY_ITEMS) {
    if (
      matchesText([
        econ.title.en,
        econ.title.si,
        econ.metricValue,
        econ.description.en,
        econ.description.si,
      ])
    ) {
      results.push({
        id: `econ-${econ.id}`,
        type: 'economy',
        title: econ.title,
        subtitle: { si: econ.metricValue, en: econ.metricValue },
        sectionId: 'economy',
        targetId: econ.id,
      });
    }
  }

  return results.slice(0, limit);
}
