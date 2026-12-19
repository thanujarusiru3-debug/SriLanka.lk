import test from 'node:test';
import assert from 'node:assert/strict';
import { PROVINCES } from '../data/geography';
import { DESTINATIONS } from '../data/destinations';
import {
  CULTURE_ITEMS,
  ECONOMY_ITEMS,
  FOOD_ITEMS,
  HISTORY_MILESTONES,
  WILDLIFE_ITEMS,
} from '../data/encyclopedia';
import {
  filterDestinations,
  filterHistoryMilestones,
  formatStatValue,
  getAllDistricts,
  getProvinceById,
  searchCatalog,
} from './catalog';

test('Sri Lanka administrative data includes exactly 9 provinces and 25 unique districts', () => {
  assert.equal(PROVINCES.length, 9);
  const allDistricts = getAllDistricts(PROVINCES);
  assert.equal(allDistricts.length, 25);

  const uniqueProvinceIds = new Set(PROVINCES.map((p) => p.id));
  const uniqueDistrictIds = new Set(allDistricts.map((d) => d.id));
  assert.equal(uniqueProvinceIds.size, 9);
  assert.equal(uniqueDistrictIds.size, 25);
});

test('all 19 requested tourism destinations are present with bilingual details', () => {
  assert.equal(DESTINATIONS.length, 19);
  for (const dest of DESTINATIONS) {
    assert.ok(dest.name.si.length > 0);
    assert.ok(dest.name.en.length > 0);
    assert.ok(dest.historicalSignificance.en.length > 10);
    assert.ok(dest.thingsToDo.en.length >= 3);
    assert.ok(dest.bestTime.en.length > 0);
    assert.ok(getProvinceById(dest.provinceId), `Missing province ${dest.provinceId} for ${dest.id}`);
  }
});

test('encyclopedia datasets cover all requested history, culture, food, wildlife, and economy topics', () => {
  assert.equal(HISTORY_MILESTONES.length, 14);
  assert.equal(CULTURE_ITEMS.length, 11);
  assert.equal(FOOD_ITEMS.length, 10);
  assert.equal(WILDLIFE_ITEMS.length, 11);
  assert.equal(ECONOMY_ITEMS.length, 11);
});

test('searchCatalog matches English and Sinhala queries across categories', () => {
  const sigiriya = searchCatalog('Sigiriya');
  assert.ok(sigiriya.some((r) => r.type === 'destination' && r.targetId === 'sigiriya'));

  const sigiriyaSi = searchCatalog('සීගිරිය');
  assert.ok(sigiriyaSi.some((r) => r.type === 'destination' && r.targetId === 'sigiriya'));

  const hoppers = searchCatalog('Hoppers');
  assert.ok(hoppers.some((r) => r.type === 'food' && r.targetId === 'hoppers'));

  const central = searchCatalog('Nuwara Eliya');
  assert.ok(central.some((r) => r.type === 'district' || r.type === 'destination'));

  assert.deepEqual(searchCatalog('   '), []);
});

test('filter helpers and stat formatting behave deterministically', () => {
  assert.equal(filterDestinations(DESTINATIONS, 'all').length, 19);
  assert.ok(filterDestinations(DESTINATIONS, 'beaches').length >= 5);
  assert.ok(filterDestinations(DESTINATIONS, 'heritage').length >= 6);
  assert.ok(filterHistoryMilestones(HISTORY_MILESTONES, 'colonial').length === 3);
  assert.equal(formatStatValue(65610, ' km²'), '65,610 km²');
  assert.equal(formatStatValue(22.2, 'M', 1), '22.2M');
});
