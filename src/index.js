export function capitalize(string) {
  return string[0].toUpperCase() + string.slice(1).toLowerCase();
}

export function reverseString(string) {
  return string.split('').reverse().join('');
}

export const calculator = {
  a: 1,
  b: 2,
  add() {
    return this.a + this.b;
  },
  substract() {
    return this.a - this.b;
  },
  multiply() {
    return this.a * this.b;
  },
  divide() {
    return parseFloat(this.a / this.b);
  },
};

export function caesarCipher(string, shifter) {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';
  let map = {};
  let result = '';

  for (let i = 0; i < alphabet.length; i++) {
    if (shifter > 0) {
      map[alphabet[i]] = alphabet[(i + shifter) % 26];
    } else {
      map[alphabet[i]] = alphabet[(i + shifter + 26) % 26];
    }
  }

  for (let i = 0; i < string.length; i++) {
    if (string.charCodeAt(i) >= 65 && string.charCodeAt(i) <= 90) {
      result += map[string[i].toLowerCase()].toUpperCase();
    } else if (string.charCodeAt(i) >= 97 && string.charCodeAt(i) <= 122) {
      result += map[string[i]];
    } else {
      result += string[i];
    }
  }
  return result;
}

export function analyzeArray(arr) {
  return {
    average: parseFloat(
      arr.reduce((acc, curr) => {
        return (acc += curr);
      }, 0) / arr.length,
    ),
    min: Math.min(...arr),
    max: Math.max(...arr),
    length: arr.length,
  };
}
