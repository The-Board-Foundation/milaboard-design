import { useMemo } from 'react';

export type CodeLanguage = 'tsx' | 'html' | 'css' | 'json' | 'bash';

export type TokenKind =
  | 'plain'
  | 'keyword'
  | 'component'
  | 'tag'
  | 'attr'
  | 'prop'
  | 'string'
  | 'fn'
  | 'number'
  | 'literal'
  | 'comment'
  | 'punct';

export interface CodeToken {
  kind: TokenKind;
  text: string;
}

type TsxFrame =
  | { mode: 'code'; braceDepth: number; canStartJsx: boolean }
  | { mode: 'jsx-tag'; isClosing: boolean; isVoid: boolean }
  | { mode: 'jsx-text' };

const VOID_TAGS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
]);

const TSX_KEYWORDS = new Set([
  'import',
  'export',
  'from',
  'as',
  'default',
  'const',
  'let',
  'var',
  'function',
  'return',
  'if',
  'else',
  'switch',
  'case',
  'break',
  'for',
  'of',
  'in',
  'while',
  'try',
  'catch',
  'finally',
  'new',
  'typeof',
  'void',
  'async',
  'await',
  'type',
  'interface',
  'extends',
]);

const TSX_LITERALS = new Set(['true', 'false', 'null', 'undefined']);

const MULTI_OPS = ['===', '!==', '...', '=>', '==', '!=', '<=', '>=', '&&', '||', '??'];
const JSX_ENABLE_CHARS = new Set(['(', '[', ',', ':', ';', '?', '!', '=', '+', '-', '*', '/', '&', '|']);
const JSX_DISABLE_CHARS = new Set([')', ']', '.']);

function createEmitter() {
  const tokens: CodeToken[] = [];
  function push(kind: TokenKind, text: string) {
    if (!text) return;
    const prev = tokens[tokens.length - 1];
    if (prev && prev.kind === kind) prev.text += text;
    else tokens.push({ kind, text });
  }
  return { tokens, push };
}

function skipWs(source: string, index: number): number {
  let i = index;
  while (i < source.length && (source[i] === ' ' || source[i] === '\t' || source[i] === '\n' || source[i] === '\r')) {
    i++;
  }
  return i;
}

function readQuoted(source: string, start: number, quote: string): number {
  let i = start + 1;
  while (i < source.length) {
    const ch = source[i];
    if (ch === '\\') {
      i += i + 1 < source.length ? 2 : 1;
      continue;
    }
    if (ch === quote) {
      return i + 1;
    }
    i++;
  }
  return source.length;
}

function isLetter(ch: string | undefined): boolean {
  return !!ch && ((ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z'));
}

function isDigit(ch: string | undefined): boolean {
  return !!ch && ch >= '0' && ch <= '9';
}

function isCallFollowing(source: string, index: number): boolean {
  if (source[index] === '(') return true;
  if (source[index] !== '<') return false;
  let i = index + 1;
  let depth = 1;
  while (i < source.length) {
    const ch = source[i];
    if (ch === '\n' || ch === '\r' || ch === ';') return false;
    if (ch === '"' || ch === "'" || ch === '`') {
      i = readQuoted(source, i, ch);
      continue;
    }
    if (ch === '<') {
      depth++;
      i++;
      continue;
    }
    if (ch === '>') {
      if (source[i - 1] === '=') {
        i++;
        continue;
      }
      depth--;
      i++;
      if (depth === 0) return source[skipWs(source, i)] === '(';
      continue;
    }
    i++;
  }
  return false;
}

function readTagName(source: string, start: number): string {
  let i = start;
  while (i < source.length) {
    const ch = source[i];
    if (isLetter(ch) || isDigit(ch) || ch === '.' || ch === '_' || ch === '-' || ch === ':') i++;
    else break;
  }
  return source.slice(start, i);
}

function tokenizeTsx(code: string): CodeToken[] {
  const { tokens, push } = createEmitter();
  const stack: TsxFrame[] = [{ mode: 'code', braceDepth: 0, canStartJsx: true }];
  let lastSigChar = '';
  let i = 0;

  function setCodeCanStartJsx(value: boolean) {
    const top = stack[stack.length - 1];
    if (top && top.mode === 'code') top.canStartJsx = value;
  }

  while (i < code.length) {
    const frame = stack[stack.length - 1];

    if (frame.mode === 'jsx-text') {
      if (code[i] === '{') {
        push('punct', '{');
        lastSigChar = '{';
        i++;
        stack.push({ mode: 'code', braceDepth: 1, canStartJsx: true });
        continue;
      }
      if (code.startsWith('</>', i)) {
        push('punct', '</>');
        lastSigChar = '>';
        i += 3;
        stack.pop();
        setCodeCanStartJsx(true);
        continue;
      }
      if (code.startsWith('<>', i)) {
        push('punct', '<>');
        lastSigChar = '>';
        i += 2;
        stack.push({ mode: 'jsx-text' });
        continue;
      }
      if (code.startsWith('</', i) && isLetter(code[i + 2])) {
        const name = readTagName(code, i + 2);
        push('punct', '</');
        push(name[0] >= 'A' && name[0] <= 'Z' ? 'component' : 'tag', name);
        lastSigChar = name[name.length - 1] || '<';
        i += 2 + name.length;
        stack.push({ mode: 'jsx-tag', isClosing: true, isVoid: false });
        continue;
      }
      if (code[i] === '<' && isLetter(code[i + 1])) {
        const name = readTagName(code, i + 1);
        push('punct', '<');
        push(name[0] >= 'A' && name[0] <= 'Z' ? 'component' : 'tag', name);
        lastSigChar = name[name.length - 1] || '<';
        i += 1 + name.length;
        stack.push({ mode: 'jsx-tag', isClosing: false, isVoid: VOID_TAGS.has(name.toLowerCase()) });
        continue;
      }
      let end = i + 1;
      while (end < code.length && code[end] !== '<' && code[end] !== '{') end++;
      push('plain', code.slice(i, end));
      i = end;
      continue;
    }

    if (frame.mode === 'jsx-tag') {
      if (code[i] === ' ' || code[i] === '\t' || code[i] === '\n' || code[i] === '\r') {
        const end = skipWs(code, i);
        push('plain', code.slice(i, end));
        i = end;
        continue;
      }
      if (code.startsWith('/>', i)) {
        push('punct', '/>');
        lastSigChar = '>';
        i += 2;
        stack.pop();
        setCodeCanStartJsx(true);
        continue;
      }
      if (code[i] === '>') {
        push('punct', '>');
        lastSigChar = '>';
        i++;
        stack.pop();
        if (frame.isClosing) {
          if (stack[stack.length - 1]?.mode === 'jsx-text') stack.pop();
          setCodeCanStartJsx(true);
        } else if (!frame.isVoid) {
          stack.push({ mode: 'jsx-text' });
        } else {
          setCodeCanStartJsx(true);
        }
        continue;
      }
      if (code[i] === '=') {
        push('punct', '=');
        lastSigChar = '=';
        i++;
        continue;
      }
      if (code[i] === '"' || code[i] === "'") {
        const end = readQuoted(code, i, code[i]);
        push('string', code.slice(i, end));
        lastSigChar = code[end - 1];
        i = end;
        continue;
      }
      if (code[i] === '{') {
        push('punct', '{');
        lastSigChar = '{';
        i++;
        stack.push({ mode: 'code', braceDepth: 1, canStartJsx: true });
        continue;
      }
      if (isLetter(code[i]) || code[i] === '_' || code[i] === ':') {
        let end = i + 1;
        while (end < code.length && (isLetter(code[end]) || isDigit(code[end]) || code[end] === '_' || code[end] === ':' || code[end] === '-')) {
          end++;
        }
        const attr = code.slice(i, end);
        push('attr', attr);
        lastSigChar = attr[attr.length - 1];
        i = end;
        continue;
      }
      push('punct', code[i]);
      lastSigChar = code[i];
      i++;
      continue;
    }

    // 'code' mode
    const wsEnd = skipWs(code, i);
    if (wsEnd > i) {
      push('plain', code.slice(i, wsEnd));
      i = wsEnd;
      continue;
    }
    if (code.startsWith('//', i)) {
      let end = code.indexOf('\n', i);
      if (end === -1) end = code.length;
      push('comment', code.slice(i, end));
      i = end;
      continue;
    }
    if (code.startsWith('/*', i)) {
      const close = code.indexOf('*/', i + 2);
      const end = close === -1 ? code.length : close + 2;
      push('comment', code.slice(i, end));
      i = end;
      continue;
    }
    if (code[i] === '"' || code[i] === "'" || code[i] === '`') {
      const end = readQuoted(code, i, code[i]);
      push('string', code.slice(i, end));
      lastSigChar = code[end - 1];
      frame.canStartJsx = false;
      i = end;
      continue;
    }
    if (code.startsWith('</>', i)) {
      push('punct', '</>');
      lastSigChar = '>';
      frame.canStartJsx = false;
      i += 3;
      continue;
    }
    if (frame.canStartJsx && code.startsWith('<>', i)) {
      push('punct', '<>');
      lastSigChar = '>';
      i += 2;
      stack.push({ mode: 'jsx-text' });
      continue;
    }
    if (frame.canStartJsx && code[i] === '<' && isLetter(code[i + 1])) {
      const name = readTagName(code, i + 1);
      push('punct', '<');
      push(name[0] >= 'A' && name[0] <= 'Z' ? 'component' : 'tag', name);
      lastSigChar = name[name.length - 1] || '<';
      i += 1 + name.length;
      stack.push({ mode: 'jsx-tag', isClosing: false, isVoid: VOID_TAGS.has(name.toLowerCase()) });
      continue;
    }
    if (code.startsWith('</', i) && isLetter(code[i + 2])) {
      const name = readTagName(code, i + 2);
      push('punct', '</');
      push(name[0] >= 'A' && name[0] <= 'Z' ? 'component' : 'tag', name);
      lastSigChar = name[name.length - 1] || '<';
      i += 2 + name.length;
      stack.push({ mode: 'jsx-tag', isClosing: true, isVoid: false });
      continue;
    }
    if (isDigit(code[i])) {
      let end = i + 1;
      while (end < code.length && isDigit(code[end])) end++;
      if (code[end] === '.' && isDigit(code[end + 1])) {
        end++;
        while (end < code.length && isDigit(code[end])) end++;
      }
      push('number', code.slice(i, end));
      lastSigChar = code[end - 1];
      frame.canStartJsx = false;
      i = end;
      continue;
    }
    if (isLetter(code[i]) || code[i] === '_' || code[i] === '$') {
      let end = i + 1;
      while (end < code.length && (isLetter(code[end]) || isDigit(code[end]) || code[end] === '_' || code[end] === '$')) {
        end++;
      }
      const word = code.slice(i, end);
      const nextSig = skipWs(code, end);
      let kind: TokenKind = 'plain';
      if (TSX_KEYWORDS.has(word)) {
        kind = 'keyword';
        frame.canStartJsx = word === 'return' || word === 'default';
      } else if (TSX_LITERALS.has(word)) {
        kind = 'literal';
        frame.canStartJsx = false;
      } else if ((lastSigChar === '{' || lastSigChar === ',') && code[nextSig] === ':' && code[nextSig + 1] !== ':') {
        kind = 'prop';
        frame.canStartJsx = false;
      } else if (isCallFollowing(code, nextSig)) {
        kind = 'fn';
        frame.canStartJsx = false;
      } else if (word[0] >= 'A' && word[0] <= 'Z') {
        kind = 'component';
        frame.canStartJsx = false;
      } else {
        frame.canStartJsx = false;
      }
      push(kind, word);
      lastSigChar = word[word.length - 1];
      i = end;
      continue;
    }
    if (code[i] === '{') {
      push('punct', '{');
      lastSigChar = '{';
      frame.braceDepth++;
      frame.canStartJsx = true;
      i++;
      continue;
    }
    if (code[i] === '}') {
      push('punct', '}');
      lastSigChar = '}';
      i++;
      if (frame.braceDepth > 0) {
        frame.braceDepth--;
        if (frame.braceDepth === 0 && stack.length > 1) {
          stack.pop();
        } else {
          frame.canStartJsx = false;
        }
      } else {
        frame.canStartJsx = false;
      }
      continue;
    }
    const multiOp = MULTI_OPS.find(op => code.startsWith(op, i));
    if (multiOp) {
      push('punct', multiOp);
      lastSigChar = multiOp[multiOp.length - 1];
      frame.canStartJsx = true;
      i += multiOp.length;
      continue;
    }
    const ch = code[i];
    push('punct', ch);
    lastSigChar = ch;
    if (JSX_ENABLE_CHARS.has(ch)) frame.canStartJsx = true;
    else if (JSX_DISABLE_CHARS.has(ch)) frame.canStartJsx = false;
    i++;
  }

  return tokens;
}

function tokenizeHtml(code: string): CodeToken[] {
  const { tokens, push } = createEmitter();
  let mode: 'text' | 'tag' = 'text';
  let i = 0;

  while (i < code.length) {
    if (mode === 'text') {
      if (code.startsWith('<!--', i)) {
        const close = code.indexOf('-->', i + 4);
        const end = close === -1 ? code.length : close + 3;
        push('comment', code.slice(i, end));
        i = end;
        continue;
      }
      if (code.startsWith('</', i) && isLetter(code[i + 2])) {
        const name = readTagName(code, i + 2);
        push('punct', '</');
        push('tag', name);
        i += 2 + name.length;
        mode = 'tag';
        continue;
      }
      if (code[i] === '<' && isLetter(code[i + 1])) {
        const name = readTagName(code, i + 1);
        push('punct', '<');
        push('tag', name);
        i += 1 + name.length;
        mode = 'tag';
        continue;
      }
      let end = i + 1;
      while (end < code.length && code[end] !== '<') end++;
      push('plain', code.slice(i, end));
      i = end;
      continue;
    }

    const wsEnd = skipWs(code, i);
    if (wsEnd > i) {
      push('plain', code.slice(i, wsEnd));
      i = wsEnd;
      continue;
    }
    if (code.startsWith('/>', i)) {
      push('punct', '/>');
      i += 2;
      mode = 'text';
      continue;
    }
    if (code[i] === '>') {
      push('punct', '>');
      i++;
      mode = 'text';
      continue;
    }
    if (code[i] === '=') {
      push('punct', '=');
      i++;
      continue;
    }
    if (code[i] === '"' || code[i] === "'") {
      const end = readQuoted(code, i, code[i]);
      push('string', code.slice(i, end));
      i = end;
      continue;
    }
    if (isLetter(code[i]) || code[i] === '_' || code[i] === ':') {
      let end = i + 1;
      while (end < code.length && (isLetter(code[end]) || isDigit(code[end]) || code[end] === '_' || code[end] === ':' || code[end] === '-')) {
        end++;
      }
      push('attr', code.slice(i, end));
      i = end;
      continue;
    }
    push('punct', code[i]);
    i++;
  }

  return tokens;
}

function isCssIdentStart(ch: string | undefined): boolean {
  return isLetter(ch) || ch === '-';
}

function isCssIdentPart(ch: string | undefined): boolean {
  return isLetter(ch) || isDigit(ch) || ch === '-' || ch === '_';
}

function isHexDigit(ch: string | undefined): boolean {
  return isDigit(ch) || (!!ch && ((ch >= 'a' && ch <= 'f') || (ch >= 'A' && ch <= 'F')));
}

const CSS_UNITS = new Set(['%', 'px', 'rem', 'em', 'vh', 'vw', 'ms', 's', 'deg']);

function tokenizeCss(code: string): CodeToken[] {
  const { tokens, push } = createEmitter();
  let i = 0;

  while (i < code.length) {
    const wsEnd = skipWs(code, i);
    if (wsEnd > i) {
      push('plain', code.slice(i, wsEnd));
      i = wsEnd;
      continue;
    }
    if (code.startsWith('/*', i)) {
      const close = code.indexOf('*/', i + 2);
      const end = close === -1 ? code.length : close + 2;
      push('comment', code.slice(i, end));
      i = end;
      continue;
    }
    if (code[i] === '"' || code[i] === "'") {
      const end = readQuoted(code, i, code[i]);
      push('string', code.slice(i, end));
      i = end;
      continue;
    }
    if (code[i] === '@' && isCssIdentStart(code[i + 1])) {
      let end = i + 2;
      while (end < code.length && isCssIdentPart(code[end])) end++;
      push('keyword', code.slice(i, end));
      i = end;
      continue;
    }
    if (code.startsWith('--', i) && isCssIdentPart(code[i + 2])) {
      let end = i + 3;
      while (end < code.length && isCssIdentPart(code[end])) end++;
      push('attr', code.slice(i, end));
      i = end;
      continue;
    }
    if (code[i] === '#') {
      let end = i + 1;
      while (end < code.length && isHexDigit(code[end]) && end - (i + 1) < 8) end++;
      const digits = end - (i + 1);
      if (digits >= 3 && !isCssIdentPart(code[end])) {
        push('number', code.slice(i, end));
        i = end;
        continue;
      }
    }
    if (isDigit(code[i])) {
      let end = i + 1;
      while (end < code.length && isDigit(code[end])) end++;
      if (code[end] === '.' && isDigit(code[end + 1])) {
        end++;
        while (end < code.length && isDigit(code[end])) end++;
      }
      if (code[end] === '%') {
        end++;
      } else {
        let unitEnd = end;
        while (unitEnd < code.length && isLetter(code[unitEnd])) unitEnd++;
        if (CSS_UNITS.has(code.slice(end, unitEnd))) end = unitEnd;
      }
      push('number', code.slice(i, end));
      i = end;
      continue;
    }
    if (isCssIdentStart(code[i])) {
      let end = i + 1;
      while (end < code.length && isCssIdentPart(code[end])) end++;
      const word = code.slice(i, end);
      const nextSig = skipWs(code, end);
      if (code[end] === '(') {
        push('fn', word);
      } else if (code[nextSig] === ':' && word === word.toLowerCase()) {
        push('prop', word);
      } else {
        push('plain', word);
      }
      i = end;
      continue;
    }
    if ('{}:;(),'.includes(code[i])) {
      push('punct', code[i]);
      i++;
      continue;
    }
    push('plain', code[i]);
    i++;
  }

  return tokens;
}

function tokenizeJson(code: string): CodeToken[] {
  const { tokens, push } = createEmitter();
  let i = 0;

  while (i < code.length) {
    const wsEnd = skipWs(code, i);
    if (wsEnd > i) {
      push('plain', code.slice(i, wsEnd));
      i = wsEnd;
      continue;
    }
    if (code[i] === '"') {
      const end = readQuoted(code, i, '"');
      const nextSig = skipWs(code, end);
      push(code[nextSig] === ':' ? 'prop' : 'string', code.slice(i, end));
      i = end;
      continue;
    }
    if (isDigit(code[i]) || (code[i] === '-' && isDigit(code[i + 1]))) {
      let end = code[i] === '-' ? i + 2 : i + 1;
      while (end < code.length && isDigit(code[end])) end++;
      if (code[end] === '.' && isDigit(code[end + 1])) {
        end++;
        while (end < code.length && isDigit(code[end])) end++;
      }
      if ((code[end] === 'e' || code[end] === 'E') && (isDigit(code[end + 1]) || ((code[end + 1] === '+' || code[end + 1] === '-') && isDigit(code[end + 2])))) {
        end += code[end + 1] === '+' || code[end + 1] === '-' ? 2 : 1;
        while (end < code.length && isDigit(code[end])) end++;
      }
      push('number', code.slice(i, end));
      i = end;
      continue;
    }
    if (isLetter(code[i])) {
      let end = i + 1;
      while (end < code.length && isLetter(code[end])) end++;
      const word = code.slice(i, end);
      push(word === 'true' || word === 'false' || word === 'null' ? 'literal' : 'plain', word);
      i = end;
      continue;
    }
    if ('{}[]:,'.includes(code[i])) {
      push('punct', code[i]);
      i++;
      continue;
    }
    push('plain', code[i]);
    i++;
  }

  return tokens;
}

function tokenizeBash(code: string): CodeToken[] {
  const { tokens, push } = createEmitter();
  let expectCommand = true;
  let i = 0;

  while (i < code.length) {
    const wsEnd = skipWs(code, i);
    if (wsEnd > i) {
      const ws = code.slice(i, wsEnd);
      if (ws.indexOf('\n') !== -1) expectCommand = true;
      push('plain', ws);
      i = wsEnd;
      continue;
    }
    if (code[i] === '#' && (i === 0 || code[i - 1] === ' ' || code[i - 1] === '\t' || code[i - 1] === '\n')) {
      let end = code.indexOf('\n', i);
      if (end === -1) end = code.length;
      push('comment', code.slice(i, end));
      i = end;
      continue;
    }
    if (code[i] === '"' || code[i] === "'") {
      const end = readQuoted(code, i, code[i]);
      push('string', code.slice(i, end));
      expectCommand = false;
      i = end;
      continue;
    }
    if (code.startsWith('&&', i) || code.startsWith('||', i)) {
      push('punct', code.slice(i, i + 2));
      expectCommand = true;
      i += 2;
      continue;
    }
    if ('|;>'.includes(code[i])) {
      push('punct', code[i]);
      expectCommand = true;
      i++;
      continue;
    }
    if (code[i] === '$' && (isLetter(code[i + 1]) || code[i + 1] === '_')) {
      let end = i + 2;
      while (end < code.length && (isLetter(code[end]) || isDigit(code[end]) || code[end] === '_')) end++;
      push('attr', code.slice(i, end));
      expectCommand = false;
      i = end;
      continue;
    }
    if (code[i] === '-' && (i === 0 || code[i - 1] === ' ' || code[i - 1] === '\t' || code[i - 1] === '\n')) {
      let end = i + 1;
      if (code[end] === '-') end++;
      if (isLetter(code[end]) || isDigit(code[end])) {
        while (end < code.length && (isLetter(code[end]) || isDigit(code[end]) || code[end] === '_' || code[end] === '-')) {
          end++;
        }
        push('attr', code.slice(i, end));
        expectCommand = false;
        i = end;
        continue;
      }
    }
    let end = i + 1;
    while (end < code.length && !' \t\n\r\'"|;&>#'.includes(code[end])) end++;
    push(expectCommand ? 'fn' : 'plain', code.slice(i, end));
    expectCommand = false;
    i = end;
  }

  return tokens;
}

export function tokenize(code: string, language: CodeLanguage): CodeToken[] {
  switch (language) {
    case 'tsx':
      return tokenizeTsx(code);
    case 'html':
      return tokenizeHtml(code);
    case 'css':
      return tokenizeCss(code);
    case 'json':
      return tokenizeJson(code);
    case 'bash':
      return tokenizeBash(code);
  }
}

export function splitTokenLines(tokens: CodeToken[]): CodeToken[][] {
  const lines: CodeToken[][] = [[]];
  for (const token of tokens) {
    if (token.text.indexOf('\n') === -1) {
      lines[lines.length - 1].push(token);
      continue;
    }
    const parts = token.text.split('\n');
    for (let idx = 0; idx < parts.length; idx++) {
      if (idx > 0) lines.push([]);
      if (parts[idx].length > 0) {
        lines[lines.length - 1].push({ kind: token.kind, text: parts[idx] });
      }
    }
  }
  return lines;
}

export function CodeBlock({
  code,
  language = 'tsx',
  showLineNumbers = false,
}: {
  code: string;
  language?: CodeLanguage;
  showLineNumbers?: boolean;
}) {
  const tokens = useMemo(() => tokenize(code, language), [code, language]);
  const lines = useMemo(() => (showLineNumbers ? splitTokenLines(tokens) : null), [tokens, showLineNumbers]);

  if (lines) {
    return (
      <pre className="code-numbered">
        <code className={`language-${language}`}>
          {lines.map((line, lineIndex) => (
            <span key={lineIndex} className="code-line">
              {line.map((token, tokenIndex) =>
                token.kind === 'plain'
                  ? token.text
                  : <span key={tokenIndex} className={`hl-${token.kind}`}>{token.text}</span>
              )}
            </span>
          ))}
        </code>
      </pre>
    );
  }

  return (
    <pre>
      <code className={`language-${language}`}>
        {tokens.map((token, index) =>
          token.kind === 'plain' ? token.text : <span key={index} className={`hl-${token.kind}`}>{token.text}</span>
        )}
      </code>
    </pre>
  );
}
