export type PasswordParams = {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
};

export type PasswordState = {
  value: string;
  isStrong: boolean;
};

export const initialValues: PasswordParams = {
  length: 12,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: false,
};

const SETS = {
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{};:,.<>/?",
};

const secureIndex = (maxExclusive: number, cryptoObj: Crypto): number => {
  const maxUint = 0xffffffff;
  const limit = Math.floor(maxUint / maxExclusive) * maxExclusive;
  const buf = new Uint32Array(1);
  let x: number;
  do {
    cryptoObj.getRandomValues(buf);
    x = buf[0]!;
  } while (x >= limit);
  return x % maxExclusive;
};

export const generatePassword = (params: PasswordParams): PasswordState => {
  const { lowercase, uppercase, numbers, symbols, length } = params;

  const activeSets: string[] = [];
  if (lowercase) activeSets.push(SETS.lowercase);
  if (uppercase) activeSets.push(SETS.uppercase);
  if (numbers) activeSets.push(SETS.numbers);
  if (symbols) activeSets.push(SETS.symbols);

  if (!activeSets.length) return { value: "", isStrong: false };

  const cryptoObj = globalThis.crypto ?? (globalThis as any).msCrypto;
  const pick = (set: string): string =>
    set[secureIndex(set.length, cryptoObj)]!;

  const chars: string[] = [];
  for (const set of activeSets) chars.push(pick(set));

  const pool = activeSets.join("");
  for (let i = chars.length; i < length; i++) chars.push(pick(pool));

  for (let i = chars.length - 1; i > 0; i--) {
    const j = secureIndex(i + 1, cryptoObj);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return {
    value: chars.join(""),
    isStrong: length >= 18 || (length >= 12 && activeSets.length >= 3),
  };
};
