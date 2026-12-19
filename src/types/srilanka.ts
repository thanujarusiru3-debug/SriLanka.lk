export type Language = 'si' | 'en';

export interface LocalizedText {
  si: string;
  en: string;
}

export interface LocalizedList {
  si: string[];
  en: string[];
}

export interface District {
  id: string;
  provinceId: string;
  name: LocalizedText;
  capital: LocalizedText;
  areaKm2: number;
  population: string;
  mainCities: LocalizedList;
  attractions: LocalizedList;
  historicalSites: LocalizedList;
  culture: LocalizedText;
  geography: LocalizedText;
  coordinates: string;
}

export interface Province {
  id: string;
  name: LocalizedText;
  capital: LocalizedText;
  areaKm2: number;
  population: string;
  climate: LocalizedText;
  summary: LocalizedText;
  geography: LocalizedText;
  culture: LocalizedText;
  highlights: LocalizedList;
  svgPath: string;
  labelX: number;
  labelY: number;
  tintHex: string;
  districts: District[];
}

export type DestinationCategory =
  | 'all'
  | 'heritage'
  | 'highlands'
  | 'beaches'
  | 'wildlife';

export interface Destination {
  id: string;
  name: LocalizedText;
  category: Exclude<DestinationCategory, 'all'>;
  provinceId: string;
  location: LocalizedText;
  coordinates: string;
  elevation: string;
  unesco?: boolean;
  image?: string;
  accentGradient: string;
  summary: LocalizedText;
  description: LocalizedText;
  historicalSignificance: LocalizedText;
  thingsToDo: LocalizedList;
  bestTime: LocalizedText;
  travelInfo: LocalizedText;
}

export type HistoryEraGroup =
  | 'all'
  | 'ancient'
  | 'medieval'
  | 'colonial'
  | 'modern';

export interface HistoryMilestone {
  id: string;
  period: string;
  group: Exclude<HistoryEraGroup, 'all'>;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  details: LocalizedText;
  keyHighlights: LocalizedList;
  location: LocalizedText;
}

export interface CultureItem {
  id: string;
  category: 'festivals' | 'arts' | 'heritage';
  title: LocalizedText;
  subtitle: LocalizedText;
  timing: LocalizedText;
  description: LocalizedText;
  significance: LocalizedText;
  image?: string;
}

export interface FoodItem {
  id: string;
  title: LocalizedText;
  sinhalaNative: string;
  origin: LocalizedText;
  description: LocalizedText;
  keyIngredients: LocalizedList;
  servingStyle: LocalizedText;
  featured?: boolean;
}

export interface WildlifeItem {
  id: string;
  group: 'species' | 'ecosystems';
  title: LocalizedText;
  scientificOrMeta: string;
  location: LocalizedText;
  status: LocalizedText;
  description: LocalizedText;
  featured?: boolean;
}

export interface EconomyItem {
  id: string;
  group: 'economy' | 'education' | 'infrastructure';
  title: LocalizedText;
  metricLabel: LocalizedText;
  metricValue: string;
  description: LocalizedText;
  keyPoints: LocalizedList;
}

export type SearchResultType =
  | 'province'
  | 'district'
  | 'destination'
  | 'history'
  | 'culture'
  | 'food'
  | 'wildlife'
  | 'economy';

export interface SearchResultItem {
  id: string;
  type: SearchResultType;
  title: LocalizedText;
  subtitle: LocalizedText;
  sectionId: string;
  targetId: string;
}
