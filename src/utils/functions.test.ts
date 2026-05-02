import {
  add,
  isPrime,
  reverseString,
  getCharactersCount,
  formatDate,
  validatePassword,
  maskCardNumber,
  groupBy,
  flattenArray,
  chunk,
} from './functions';

describe('add', () => {
  test('adds two positive numbers', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('adds a positive and a negative number', () => {
    expect(add(10, -4)).toBe(6);
  });

  test('adds two negative numbers', () => {
    expect(add(-3, -7)).toBe(-10);
  });

  test('returns the same number when adding zero', () => {
    expect(add(5, 0)).toBe(5);
  });

  test('handles floating point numbers', () => {
    expect(add(0.1, 0.2)).toBeCloseTo(0.3);
  });
});

describe('isPrime', () => {
  test('returns false for 0', () => {
    expect(isPrime(0)).toBe(false);
  });

  test('returns false for 1', () => {
    expect(isPrime(1)).toBe(false);
  });

  test('returns true for 2', () => {
    expect(isPrime(2)).toBe(true);
  });

  test('returns true for 7', () => {
    expect(isPrime(7)).toBe(true);
  });

  test('returns false for 9', () => {
    expect(isPrime(9)).toBe(false);
  });

  test('returns true for 97', () => {
    expect(isPrime(97)).toBe(true);
  });

  test('returns false for negative numbers', () => {
    expect(isPrime(-5)).toBe(false);
  });
});

describe('reverseString', () => {
  test('reverses a regular string', () => {
    expect(reverseString('hello')).toBe('olleh');
  });

  test('returns empty string for empty input', () => {
    expect(reverseString('')).toBe('');
  });

  test('returns same string for a palindrome', () => {
    expect(reverseString('racecar')).toBe('racecar');
  });

  test('reverses a string with spaces', () => {
    expect(reverseString('hello world')).toBe('dlrow olleh');
  });
});

describe('getCharactersCount', () => {
  test('counts each character correctly', () => {
    expect(getCharactersCount('hello')).toEqual({ h: 1, e: 1, l: 2, o: 1 });
  });

  test('returns empty object for empty string', () => {
    expect(getCharactersCount('')).toEqual({});
  });

  test('counts spaces as characters', () => {
    expect(getCharactersCount('a a')).toEqual({ a: 2, ' ': 1 });
  });

  test('is case-sensitive', () => {
    expect(getCharactersCount('aA')).toEqual({ a: 1, A: 1 });
  });
});

describe('formatDate', () => {
  test('formats a date to YYYY-MM-DD', () => {
    expect(formatDate(new Date(2024, 0, 5))).toBe('2024-01-05');
  });

  test('pads single-digit month and day with leading zeros', () => {
    expect(formatDate(new Date(2023, 8, 3))).toBe('2023-09-03');
  });

  test('handles December correctly', () => {
    expect(formatDate(new Date(2025, 11, 31))).toBe('2025-12-31');
  });
});

describe('validatePassword', () => {
  test('returns true for a valid password', () => {
    expect(validatePassword('Secure@1')).toBe(true);
  });

  test('returns false when shorter than 8 characters', () => {
    expect(validatePassword('Ab1!')).toBe(false);
  });

  test('returns false when missing uppercase letter', () => {
    expect(validatePassword('secure@1pass')).toBe(false);
  });

  test('returns false when missing a number', () => {
    expect(validatePassword('Secure@pass')).toBe(false);
  });

  test('returns false when missing a special character', () => {
    expect(validatePassword('Secure1pass')).toBe(false);
  });
});

describe('maskCardNumber', () => {
  test('masks all but the last 4 digits', () => {
    expect(maskCardNumber('1234567890121234')).toBe('************1234');
  });

  test('handles card numbers with spaces', () => {
    expect(maskCardNumber('4111 1111 1111 1111')).toBe('************1111');
  });

  test('returns the string as-is if shorter than 4 chars', () => {
    expect(maskCardNumber('123')).toBe('123');
  });
});

describe('groupBy', () => {
  const people = [
    { name: 'Alice', department: 'Engineering' },
    { name: 'Bob', department: 'Marketing' },
    { name: 'Charlie', department: 'Engineering' },
    { name: 'Diana', department: 'Marketing' },
    { name: 'Eve', department: 'HR' },
  ];

  test('groups items by a string key', () => {
    const result = groupBy(people, 'department');
    expect(result['Engineering']).toHaveLength(2);
    expect(result['Marketing']).toHaveLength(2);
    expect(result['HR']).toHaveLength(1);
  });

  test('preserves the original objects in groups', () => {
    const result = groupBy(people, 'department');
    expect(result['Engineering'][0].name).toBe('Alice');
  });

  test('returns empty object for empty array', () => {
    expect(groupBy([], 'name' as never)).toEqual({});
  });
});

describe('flattenArray', () => {
  test('flattens a one-level nested array', () => {
    expect(flattenArray([1, [2, 3], 4])).toEqual([1, 2, 3, 4]);
  });

  test('flattens deeply nested arrays', () => {
    expect(flattenArray([1, [2, [3, [4]]]])).toEqual([1, 2, 3, 4]);
  });

  test('returns the same array if already flat', () => {
    expect(flattenArray([1, 2, 3])).toEqual([1, 2, 3]);
  });

  test('returns empty array for empty input', () => {
    expect(flattenArray([])).toEqual([]);
  });
});

describe('chunk', () => {
  test('splits array into chunks of given size', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  test('returns one chunk when size equals array length', () => {
    expect(chunk([1, 2, 3], 3)).toEqual([[1, 2, 3]]);
  });

  test('returns empty array for empty input', () => {
    expect(chunk([], 2)).toEqual([]);
  });

  test('throws when size is 0', () => {
    expect(() => chunk([1, 2], 0)).toThrow('size must be greater than 0');
  });
});
