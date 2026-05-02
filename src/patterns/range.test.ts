import { range } from './range';

describe('range', () => {
  test('generates numbers from 0 to 5 (exclusive)', () => {
    expect(range(0, 5)).toEqual([0, 1, 2, 3, 4]);
  });

  test('generates numbers from 1 to 6', () => {
    expect(range(1, 6)).toEqual([1, 2, 3, 4, 5]);
  });

  test('generates numbers with step 2', () => {
    expect(range(0, 10, 2)).toEqual([0, 2, 4, 6, 8]);
  });

  test('generates odd numbers from 1 to 10', () => {
    expect(range(1, 10, 2)).toEqual([1, 3, 5, 7, 9]);
  });

  test('counts down with a negative step', () => {
    expect(range(10, 0, -2)).toEqual([10, 8, 6, 4, 2]);
  });

  test('counts down by 1', () => {
    expect(range(5, 0, -1)).toEqual([5, 4, 3, 2, 1]);
  });

  test('returns empty array when start equals end', () => {
    expect(range(5, 5)).toEqual([]);
  });

  test('returns empty array when start > end with positive step', () => {
    expect(range(10, 5)).toEqual([]);
  });

  test('returns empty array when start < end with negative step', () => {
    expect(range(0, 10, -1)).toEqual([]);
  });

  test('handles negative start values', () => {
    expect(range(-3, 3)).toEqual([-3, -2, -1, 0, 1, 2]);
  });

  test('throws when step is 0', () => {
    expect(() => range(0, 10, 0)).toThrow('step cannot be zero');
  });
});
