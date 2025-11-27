// Import or define the regex pattern from main.js
const usernameRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}:"<>?]).{8,}$/;

describe('Username validation regex', () => {
  test('valid username: meets all requirements', () => {
    expect(usernameRegex.test('Abcdef1!')).toBe(true);
    expect(usernameRegex.test('Password1@')).toBe(true);
    expect(usernameRegex.test('A1!aaaaa')).toBe(true);
    expect(usernameRegex.test('Z9#qwerty')).toBe(true);
  });

  test('invalid username: too short', () => {
    expect(usernameRegex.test('A1!a')).toBe(false);
    expect(usernameRegex.test('A1!aaaa')).toBe(false);
  });

  test('invalid username: missing uppercase', () => {
    expect(usernameRegex.test('abcdef1!')).toBe(false);
    expect(usernameRegex.test('password1@')).toBe(false);
  });

  test('invalid username: missing number', () => {
    expect(usernameRegex.test('Abcdefg!')).toBe(false);
    expect(usernameRegex.test('Password!')).toBe(false);
  });

  test('invalid username: missing special character', () => {
    expect(usernameRegex.test('Abcdefg1')).toBe(false);
    expect(usernameRegex.test('Password1')).toBe(false);
  });

  test('invalid username: missing multiple requirements', () => {
    expect(usernameRegex.test('abcdefg1')).toBe(false); // missing uppercase, special
    expect(usernameRegex.test('ABCDEFG!')).toBe(false); // missing number
    expect(usernameRegex.test('1234567!')).toBe(false); // missing uppercase
  });
});