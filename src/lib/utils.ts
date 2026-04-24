import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const UNICODE_MAP: Record<string, Record<string, string>> = {
  bold: {
    a: "𝐚", b: "𝐛", c: "𝐜", d: "𝐝", e: "𝐞", f: "𝐟", g: "𝐠", h: "𝐡", i: "𝐢", j: "𝐣", k: "𝐤", l: "𝐥", m: "𝐦", n: "𝐧", o: "𝐨", p: "𝐩", q: "𝐪", r: "𝐫", s: "𝐬", t: "𝐭", u: "𝐮", v: "𝐯", w: "𝐰", x: "𝐱", y: "𝐲", z: "𝐳",
    A: "𝐀", B: "𝐁", C: "𝐂", D: "𝐃", E: "𝐄", F: "𝐅", G: "𝐆", H: "𝐇", I: "𝐈", J: "𝐉", K: "𝐊", L: "𝐋", M: "𝐌", N: "𝐍", O: "𝐎", P: "𝐏", Q: "𝐐", R: "𝐑", S: "𝐒", T: "𝐓", U: "𝐔", V: "𝐕", W: "𝐖", X: "𝐗", Y: "𝐘", Z: "𝐙",
    "0": "𝟎", "1": "𝟏", "2": "𝟐", "3": "𝟑", "4": "𝟒", "5": "𝟓", "6": "𝟔", "7": "𝟕", "8": "𝟖", "9": "𝟗"
  },
  italic: {
    a: "italic_a", // Placeholder, will compute
  }
};

// Helper to shift characters to specific unicode ranges
const shiftChars = (text: string, startCode: number, alphabetStart: string) => {
  const diff = startCode - alphabetStart.charCodeAt(0);
  return text.split('').map(char => {
    const code = char.charCodeAt(0);
    if (/[a-z]/.test(char)) return String.fromCodePoint(code + (startCode - 97));
    if (/[A-Z]/.test(char)) return String.fromCodePoint(code + (startCode - 65));
    return char;
  }).join('');
};

// More robust mapping for common styles
export type StyleType = 
  | 'bold' | 'italic' | 'bold-italic' 
  | 'script' | 'bold-script' 
  | 'fraktur' | 'bold-fraktur' 
  | 'double-struck' | 'monospace'
  | 'sans-bold' | 'sans-italic' | 'sans-bold-italic'
  | 'circled' | 'circled-neg' 
  | 'squared' | 'squared-neg'
  | 'small-caps'
  | 'underline'
  | 'strikethrough'
  | 'fullwidth';

export interface StylizedVariation {
  id: StyleType;
  name: string;
  text: string;
}

const SCRIPT_MAP: Record<string, string> = {
  'A': "𝒜", 'B': "ℬ", 'C': "𝒞", 'D': "𝒟", 'E': "ℰ", 'F': "ℱ", 'G': "𝒢", 'H': "ℋ", 'I': "ℐ", 'J': "𝒥", 'K': "𝒦", 'L': "ℒ", 'M': "ℳ", 'N': "𝒩", 'O': "𝒪", 'P': "𝒫", 'Q': "𝒬", 'R': "ℛ", 'S': "𝒮", 'T': "𝒯", 'U': "𝒰", 'V': "𝒱", 'W': "𝒲", 'X': "𝒳", 'Y': "𝒴", 'Z': "𝒵",
  'a': "𝒶", 'b': "𝒷", 'c': "𝒸", 'd': "𝒹", 'e': "ℯ", 'f': "𝒻", 'g': "ℊ", 'h': "𝒽", 'i': "𝒾", 'j': "𝒿", 'k': "𝓀", 'l': "𝓁", 'm': "𝓂", 'n': "𝓃", 'o': "ℴ", 'p': "𝓅", 'q': "𝓆", 'r': "𝓇", 's': "𝓈", 't': "𝓉", 'u': "𝓊", 'v': "𝓋", 'w': "𝓌", 'x': "𝓍", 'y': "𝓎", 'z': "𝓏"
};

const DOUBLE_STRUCK_EXCEPTIONS: Record<string, string> = {
  'C': "ℂ", 'H': "ℍ", 'N': "ℕ", 'P': "ℙ", 'Q': "ℚ", 'R': "ℝ", 'Z': "ℤ"
};

const FRAKTUR_EXCEPTIONS: Record<string, string> = {
  'C': "ℭ", 'H': "ℌ", 'I': "ℑ", 'R': "ℜ", 'Z': "ℨ"
};

const SMALL_CAPS_MAP: Record<string, string> = {
  a: "ᴀ", b: "ʙ", c: "ᴄ", d: "ᴅ", e: "ᴇ", f: "ғ", g: "ɢ", h: "ʜ", i: "ɪ", j: "ᴊ", k: "ᴋ", l: "ʟ", m: "ᴍ", n: "ɴ", o: "ᴏ", p: "ᴘ", q: "ǫ", r: "ʀ", s: "s", t: "ᴛ", u: "ᴜ", v: "ᴠ", w: "ᴡ", x: "x", y: "ʏ", z: "ᴢ",
  A: "ᴀ", B: "ʙ", C: "ᴄ", D: "ᴅ", E: "ᴇ", F: "ғ", G: "ɢ", H: "ʜ", I: "ɪ", J: "ᴊ", K: "ᴋ", L: "ʟ", M: "ᴍ", N: "ɴ", O: "ᴏ", P: "ᴘ", Q: "ǫ", R: "ʀ", S: "s", T: "ᴛ", U: "ᴜ", V: "ᴠ", W: "ᴡ", X: "x", Y: "ʏ", Z: "ᴢ"
};

export const transformText = (text: string, style: StyleType | 'normal'): string => {
  if (style === 'normal') return text;

  // Handle styles that use combining characters
  if (style === 'underline') {
    return text.split('').map(char => char + '\u0332').join('');
  }
  if (style === 'strikethrough') {
    return text.split('').map(char => char + '\u0336').join('');
  }
  if (style === 'fullwidth') {
    return text.toUpperCase().split('').join(' ');
  }

  let upperStart = 0;
  let lowerStart = 0;
  let numStart = 0;

  switch (style) {
    case 'bold':
      upperStart = 0x1D400; lowerStart = 0x1D41A; numStart = 0x1D7CE;
      break;
    case 'italic':
      upperStart = 0x1D434; lowerStart = 0x1D44E;
      break;
    case 'bold-italic':
      upperStart = 0x1D468; lowerStart = 0x1D482;
      break;
    case 'script':
      return text.split('').map(char => SCRIPT_MAP[char] || char).join('');
    case 'bold-script':
      upperStart = 0x1D4D0; lowerStart = 0x1D4EA;
      break;
    case 'fraktur':
      upperStart = 0x1D504; lowerStart = 0x1D51E;
      break;
    case 'bold-fraktur':
      upperStart = 0x1D56C; lowerStart = 0x1D586;
      break;
    case 'double-struck':
      upperStart = 0x1D538; lowerStart = 0x1D552; numStart = 0x1D7D8;
      break;
    case 'monospace':
      upperStart = 0x1D670; lowerStart = 0x1D68A; numStart = 0x1D7F6;
      break;
    case 'sans-bold':
      upperStart = 0x1D5D4; lowerStart = 0x1D5EE; numStart = 0x1D7EC;
      break;
    case 'sans-italic':
      upperStart = 0x1D608; lowerStart = 0x1D622;
      break;
    case 'sans-bold-italic':
      upperStart = 0x1D63C; lowerStart = 0x1D656;
      break;
    case 'circled':
      upperStart = 0x24B6; lowerStart = 0x24D0; numStart = 0x2460;
      break;
    case 'circled-neg':
      upperStart = 0x1F150; lowerStart = 0x1F150; numStart = 0x278A; // Simplified logic
      break;
    case 'squared':
      upperStart = 0x1F130; lowerStart = 0x1F130;
      break;
    case 'squared-neg':
      upperStart = 0x1F170; lowerStart = 0x1F170;
      break;
    case 'small-caps':
      return text.split('').map(char => SMALL_CAPS_MAP[char] || char).join('');
  }

  return text.split('').map(char => {
    const code = char.charCodeAt(0);
    // Circles and Squares adjustment
    if (style === 'circled' && char === '0') return '⓪';
    if (style === 'circled' && /[1-9]/.test(char)) return String.fromCodePoint(0x2460 + (code - 49));
    
    // Default Offset logic
    if (/[A-Z]/.test(char) && upperStart) {
      if (style === 'double-struck' && DOUBLE_STRUCK_EXCEPTIONS[char]) return DOUBLE_STRUCK_EXCEPTIONS[char];
      if (style === 'fraktur' && FRAKTUR_EXCEPTIONS[char]) return FRAKTUR_EXCEPTIONS[char];
      return String.fromCodePoint(upperStart + (code - 65));
    }
    if (/[a-z]/.test(char) && lowerStart) {
      if (style === 'italic' && char === 'h') return "ℎ";
      return String.fromCodePoint(lowerStart + (code - 97));
    }
    if (/[0-9]/.test(char) && numStart) return String.fromCodePoint(numStart + (code - 48));
    return char;
  }).join('');
};

export const getAllVariations = (text: string): StylizedVariation[] => {
  const styles: { id: StyleType; name: string }[] = [
    { id: 'bold', name: 'Bold' },
    { id: 'italic', name: 'Italic' },
    { id: 'bold-italic', name: 'Bold Italic' },
    { id: 'fullwidth', name: 'Full Width' },
    { id: 'underline', name: 'Underline' },
    { id: 'strikethrough', name: 'Strikethrough' },
    { id: 'sans-bold', name: 'Sans Bold' },
    { id: 'sans-italic', name: 'Sans Italic' },
    { id: 'sans-bold-italic', name: 'Sans Bold Italic' },
    { id: 'script', name: 'Script' },
    { id: 'bold-script', name: 'Bold Script' },
    { id: 'fraktur', name: 'Fraktur' },
    { id: 'bold-fraktur', name: 'Bold Fraktur' },
    { id: 'double-struck', name: 'Double Struck' },
    { id: 'monospace', name: 'Monospace' },
    { id: 'circled', name: 'Circled' },
    { id: 'circled-neg', name: 'Black Circled' },
    { id: 'squared', name: 'Squared' },
    { id: 'squared-neg', name: 'Black Squared' },
    { id: 'small-caps', name: 'Small Caps' },
  ];

  return styles.map(s => ({
    id: s.id,
    name: s.name,
    text: transformText(text, s.id)
  }));
};

export const EMOJIS = [
  "🔥", "🚀", "💡", "✨", "✅", "📍", "💼", "📈", "📢", "💬",
  "🙌", "👋", "🤝", "💯", "🌟", "📱", "💻", "🧠", "🎯", "🛠️",
  "⚡", "💎", "🔗", "⭐", "🎉", "📅", "❌", "❓", "❗", "👇",
  "👉", "🏠", "🎁", "🔋", "💰", "📌", "📉"
];
