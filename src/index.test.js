import { capitalize } from '.';
import { reverseString } from '.';
import { calculator } from '.';
import { caesarCipher } from '.';
import { analyzeArray } from '.';

it('Capitalize', () => {
  expect(capitalize('eu')).toBe('Eu');
});

it('Reverse', () => {
  expect(reverseString('ab')).toBe('ba');
});

it('Calculator', () => {
  expect(calculator.add()).toBe(3);
  expect(calculator.substract()).toBe(-1);
  expect(calculator.multiply()).toBe(2);
  expect(calculator.divide()).toBe(0.5);
});

it('Caesar', () => {
  expect(caesarCipher('xyz', 3)).toBe('abc');
  expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
  expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});

it('Analyze', () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toStrictEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});
