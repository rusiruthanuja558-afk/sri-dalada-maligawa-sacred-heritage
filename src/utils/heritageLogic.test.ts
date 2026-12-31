import test from 'node:test';
import assert from 'node:assert/strict';
import {
  resolveInitialLanguage,
  shouldAutoStart,
  formatChapterLabel,
  stepCircularIndex,
  filterItemsByCategory,
  computeScrollProgress,
} from './heritageLogic';

test('resolveInitialLanguage prioritizes query parameter over stored preference', () => {
  assert.equal(resolveInitialLanguage('en', '?lang=si'), 'si');
  assert.equal(resolveInitialLanguage('si', '?lang=en'), 'en');
  assert.equal(resolveInitialLanguage('si', ''), 'si');
  assert.equal(resolveInitialLanguage('invalid', ''), 'en');
  assert.equal(resolveInitialLanguage(null, ''), 'en');
});

test('shouldAutoStart detects autostart and skipIntro query flags', () => {
  assert.equal(shouldAutoStart('?autostart=1'), true);
  assert.equal(shouldAutoStart('?skipIntro=1'), true);
  assert.equal(shouldAutoStart('?lang=si'), false);
  assert.equal(shouldAutoStart(''), false);
});

test('formatChapterLabel formats zero-padded chapter indicators and clamps bounds', () => {
  assert.equal(formatChapterLabel(1, 9), '01 / 09');
  assert.equal(formatChapterLabel(6, 9), '06 / 09');
  assert.equal(formatChapterLabel(0, 9), '01 / 09');
  assert.equal(formatChapterLabel(14, 9), '09 / 09');
});

test('stepCircularIndex wraps smoothly in both directions', () => {
  assert.equal(stepCircularIndex(0, -1, 5), 4);
  assert.equal(stepCircularIndex(4, 1, 5), 0);
  assert.equal(stepCircularIndex(2, 1, 5), 3);
  assert.equal(stepCircularIndex(0, 1, 0), 0);
});

test('filterItemsByCategory filters gallery items accurately', () => {
  const sample = [
    { id: '1', category: 'exterior' },
    { id: '2', category: 'perahera' },
    { id: '3', category: 'exterior' },
  ];
  assert.equal(filterItemsByCategory(sample, 'all').length, 3);
  assert.equal(filterItemsByCategory(sample, 'exterior').length, 2);
  assert.equal(filterItemsByCategory(sample, 'perahera').length, 1);
  assert.equal(filterItemsByCategory(sample, 'unknown').length, 0);
});

test('computeScrollProgress clamps ratio between 0 and 1', () => {
  assert.equal(computeScrollProgress(0, 2000, 900), 0);
  assert.equal(computeScrollProgress(550, 2000, 900), 0.5);
  assert.equal(computeScrollProgress(1500, 2000, 900), 1);
  assert.equal(computeScrollProgress(100, 800, 900), 0);
});
