import assert from 'node:assert/strict';
import { test } from 'node:test';
import { themes } from '../colours.mjs';
import { channels, contrast, linear, over } from './contrast.mjs';

const CODE = ['ink', 'mark', 'comment', 'keyword', 'storage', 'string', 'tag', 'type', 'function', 'number', 'attr'];
const STATES = ['add', 'del', 'warn', 'info', 'link', 'heading', 'accent', 'green', 'magenta', 'cyan', 'blue'];
const each = Object.entries(themes).flatMap(([name, modes]) => Object.entries(modes).map(([mode, c]) => ({ name, label: `${name} ${mode}`, c })));

test('every colour is a real one', () => {
  for (const { label, c } of each) for (const [name, colour] of Object.entries(c)) assert.match(colour, /^#[0-9a-f]{6}([0-9a-f]{2})?$/, `${label} ${name}`);
});

test('words can be read on every ground: 4.5, and 7 for the code of Lightning', () => {
  for (const { name, label, c } of each) {
    for (const word of [...CODE, ...STATES]) {
      for (const under of ['ground', 'side', 'hl', 'sel', 'hover']) {
        const least = name === 'lightning' && under === 'ground' ? 7 : 4.5;
        const found = contrast(channels(c[word]), channels(c[under]));
        assert.ok(found >= least, `${label}: ${word} on ${under} is ${found.toFixed(2)}, below ${least}`);
      }
    }
    const bar = contrast(channels(c.statusInk), channels(c.status));
    assert.ok(bar >= 4.5, `${label}: status bar is ${bar.toFixed(2)}`);
    const button = contrast(channels(c.ground), channels(c.button));
    assert.ok(button >= 4.5, `${label}: button is ${button.toFixed(2)}`);
  }
});

test('text stays readable when it is selected, marked or found', () => {
  for (const { label, c } of each) {
    for (const layer of ['select', 'word', 'find']) {
      const under = over(c[layer], c.ground);
      const text = contrast(channels(c.ink), under);
      assert.ok(text >= 4.5, `${label}: text on ${layer} is ${text.toFixed(2)}`);
      for (const word of CODE) {
        const found = contrast(channels(c[word]), under);
        assert.ok(found >= 3, `${label}: ${word} on ${layer} is ${found.toFixed(2)}`);
      }
    }
  }
});

// Machado, Oliveira and Fernandes (2009), full strength.
const SIGHT = {
  normal: [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
  protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritanopia: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
const lab = (hex, sight) => {
  const from = channels(hex).map(linear);
  const [r, g, b] = sight.map((row) => Math.min(1, Math.max(0, row.reduce((sum, share, at) => sum + share * from[at], 0))));
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const [x, y, z] = [(0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.9505, 0.2126 * r + 0.7152 * g + 0.0722 * b, (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.089].map(f);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
};

test('the code colours of Lightning stay apart with colour blindness', () => {
  const words = ['keyword', 'string', 'type', 'function', 'number'];
  for (const { label, c } of each.filter(({ name }) => name === 'lightning')) {
    for (const [kind, sight] of Object.entries(SIGHT)) {
      for (const [at, one] of words.entries()) {
        for (const other of words.slice(at + 1)) {
          const apart = Math.hypot(...lab(c[one], sight).map((part, i) => part - lab(c[other], sight)[i]));
          assert.ok(apart >= 18, `${label}, ${kind}: ${one} and ${other} are ${apart.toFixed(1)} apart`);
        }
      }
    }
  }
});
