import {describe, expect, it} from 'vitest';
import {generateRandomCode, generateRandomLetter} from '../../helpers/char.js';

describe('generateRandomLetter', () => {
  it('returns a single alphanumeric character', () => {
    for (let i = 0; i < 200; i++) {
      expect(generateRandomLetter()).toMatch(/^[a-zA-Z0-9]$/);
    }
  });
  it('uses more than one distinct character', () => {
    const seen = new Set(Array.from({length: 300}, () => generateRandomLetter()));
    expect(seen.size).toBeGreaterThan(20);
  });
});

describe('generateRandomCode', () => {
  it('returns exactly the requested number of characters', () => {
    expect(generateRandomCode(6)).toHaveLength(6);
    expect(generateRandomCode(1)).toHaveLength(1);
    expect(generateRandomCode(12)).toHaveLength(12);
  });
  it('returns an empty string for length 0', () => {
    expect(generateRandomCode(0)).toBe('');
  });
  it('contains only alphanumeric characters', () => {
    for (let i = 0; i < 100; i++) {
      expect(generateRandomCode(6)).toMatch(/^[a-zA-Z0-9]{6}$/);
    }
  });
  it('produces different codes across calls', () => {
    const codes = new Set(Array.from({length: 50}, () => generateRandomCode(6)));
    expect(codes.size).toBeGreaterThan(45);
  });
});
