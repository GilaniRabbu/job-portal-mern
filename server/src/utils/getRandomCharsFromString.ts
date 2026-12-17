import crypto from 'crypto';

export const getRandomCharsFromString = (str: string, length: number) => {
  if (!str || length <= 0) return '';

  let result = '';
  for (let i = 0; i < length; i++) {
    const randomIndex = crypto.randomInt(0, str.length);
    result += str[randomIndex];
  }
  return result.toUpperCase();
};
