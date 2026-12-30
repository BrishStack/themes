import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { themes } from '../../colours.mjs';
import { channels, contrast, over } from '../../test/contrast.mjs';
import { files } from '../build.mjs';

const each = Object.entries(files).map(([file, text]) => {
  const [name, mode] = file.replace('.json', '').split('-');
  return { label: `${name} ${mode}`, name, c: themes[name][mode], theme: JSON.parse(text) };
});

/** What the theme gives a piece of code: `scopes` goes from the outer name to the inner one. */
function look(theme, scopes, key) {
  const is = (scope, name) => scope === name || scope.startsWith(`${name}.`);
  for (let at = scopes.length - 1; at >= 0; at--) {
    let best = null;
    for (const { scope, settings } of theme.tokenColors) {
      if (settings[key] === undefined) continue;
      for (const selector of scope) {
        const names = selector.split(' ');
        const own = names.pop();
        let from = at - 1;
        const fits = is(scopes[at], own) && names.reverse().every((name) => {
          while (from >= 0 && !is(scopes[from], name)) from--;
          return from-- >= 0;
        });
        const weight = own.split('.').length * 100 + names.length;
        if (fits && weight >= (best?.weight ?? 0)) best = { weight, value: settings[key] };
      }
    }
    if (best) return best.value;
  }
}

// The names are the ones the grammars of these languages give.
const CODE = {
  'Svelte: click in on:click': ['attr', 'meta.directive.on.svelte entity.name.type.svelte'],
  'Blade: {{': ['mark', 'meta.function.echo.blade support.function.construct.begin.blade'],
  'Blade: !!}': ['mark', 'meta.function.echo.blade support.function.construct.end.blade'],
  'Blade: ( of @if': ['mark', 'meta.directive.blade begin.bracket.round.blade.php'],
  'Handlebars: {{': ['mark', 'meta.function.inline.other.handlebars support.constant.handlebars'],
  'Handlebars: if': ['keyword', 'support.constant.handlebars keyword.control'],
  'Handlebars: size=': ['attr', 'entity.other.attribute-name.handlebars variable.parameter.handlebars'],
  'Handlebars: = of size=': ['mark', 'meta.function.inline.other.handlebars entity.other.attribute-name.handlebars'],
  'MDX: { of {x}': ['mark', 'entity.name.section.mdx string.other.begin.expression.mdx.js'],
  'MDX: **': ['mark', 'string.other.strong.asterisk.mdx'],
  'Pug: #{': ['mark', 'string.interpolated.pug'],
  'Terraform: "aws_x" of a block': ['string', 'meta.block.hcl variable.other.enummember.hcl'],
  'Stylus: &': ['tag', 'meta.selector.stylus'],
  'Angular: u in "as u"': ['ink', 'control.block.ng control.block.expression.ng entity.name.type.ts'],
  'TypeScript: a real type': ['type', 'source.ts entity.name.type.ts'],
  'Pug: ( of attributes': ['mark', 'meta.tag.other constant.name.attribute.tag.pug'],
  'HTML: nbsp': ['number', 'text.html constant.character.entity.named.nbsp.html'],
  'HTML: & of &nbsp;': ['number', 'constant.character.entity.named.nbsp.html punctuation.definition.entity.html'],
  'Python: {} in a string': ['number', 'string.quoted.python constant.character.format.placeholder.other.python'],
  'Python: __all__': ['storage', 'support.variable.magic.python'],
  'PowerShell: $_': ['storage', 'support.variable.automatic.powershell'],
  'PHP: a namespace': ['type', 'support.other.namespace.php'],
  'PHP: an attribute': ['type', 'support.attribute.php'],
  'C++: std': ['type', 'entity.name.scope-resolution.cpp'],
  'Kotlin: a package': ['type', 'entity.name.package.kotlin'],
  'Dart: < of a type': ['mark', 'other.source.dart'],
  'TypeScript: a label': ['attr', 'entity.name.label.ts'],
  'CSS: 50% of a keyframe': ['number', 'entity.other.keyframe-offset.percentage.css'],
  'Markdown: the language of a code block': ['type', 'markup.fenced_code.block.markdown fenced_code.block.language.markdown'],
  'git: diff --git': ['comment', 'meta.diff.header.git'],
  'git: @@': ['keyword', 'meta.diff.range.unified punctuation.definition.range.diff'],
  'TypeScript: a member of an enum': ['number', 'variable.other.enummember.ts'],
  'Ruby: a constant': ['number', 'variable.other.constant.ruby'],
  'TypeScript: const x stays plain': ['ink', 'variable.other.constant.ts'],
  'SCSS: $x': ['attr', 'variable.scss'],
  'Less: x of @x': ['attr', 'variable.other.readwrite.less support.other.variable.less'],
  'Less: @ of @x': ['attr', 'variable.other.readwrite.less punctuation.definition.variable.less'],
  'Stylus: $x': ['attr', 'variable.stylus'],
};

test('code in every language has the colour of its meaning', () => {
  for (const { label, c, theme } of each) {
    for (const [what, [colour, scopes]] of Object.entries(CODE)) assert.equal(look(theme, scopes.split(' '), 'foreground'), c[colour], `${label}, ${what}`);
  }
});

test('attributes are cursive in every kind of template, and class names in CSS are not', () => {
  for (const { name, theme } of each.filter(({ name }) => name !== 'lightning')) {
    for (const scope of ['html.vue', 'html', 'tsx', 'svelte', 'class.svelte', 'astro', 'tag.pug', 'xml', 'localname.xml', 'namespace.xml', 'handlebars']) assert.equal(look(theme, [`entity.other.attribute-name.${scope}`], 'fontStyle'), 'italic', `${name} ${scope}`);
    assert.equal(look(theme, ['entity.name.type.svelte'], 'fontStyle'), 'italic');
    assert.equal(look(theme, ['entity.other.attribute-name.class.css'], 'fontStyle'), undefined);
  }
  assert.equal(look(each[0].theme, ['markup.strikethrough.markdown'], 'fontStyle'), 'strikethrough');
});

test('the guide turns off every italic we turn on', () => {
  const guide = readFileSync(join(import.meta.dirname, '../README.md'), 'utf8');
  const off = JSON.parse(guide.match(/No italics\?[^`]*```json\n([\s\S]*?)```/)[1])['editor.tokenColorCustomizations']['[BrishStack*]'].textMateRules[0].scope;
  const on = each[0].theme.tokenColors.filter(({ settings, scope }) => settings.fontStyle === 'italic' && scope[0] !== 'markup.italic').flatMap(({ scope }) => scope);
  assert.deepEqual(off, on);
});

// Words, what is behind them, and what is behind that when it lets the ground through.
const WORDS = [
  ['statusBar.foreground', 'statusBarItem.hoverBackground', 'statusBar.background'],
  ['statusBar.foreground', 'statusBarItem.activeBackground', 'statusBar.background'],
  ['statusBar.foreground', 'statusBarItem.prominentBackground', 'statusBar.background'],
  ['statusBarItem.errorForeground', 'statusBarItem.errorBackground'],
  ['statusBarItem.warningForeground', 'statusBarItem.warningBackground'],
  ['statusBarItem.offlineForeground', 'statusBarItem.offlineBackground'],
  ['statusBarItem.errorHoverForeground', 'statusBarItem.errorHoverBackground'],
  ['statusBarItem.warningHoverForeground', 'statusBarItem.warningHoverBackground'],
  ['statusBarItem.offlineHoverForeground', 'statusBarItem.offlineHoverBackground'],
  ['activityErrorBadge.foreground', 'activityErrorBadge.background'],
  ['activityWarningBadge.foreground', 'activityWarningBadge.background'],
  ['profileBadge.foreground', 'profileBadge.background'],
  ['debugView.exceptionLabelForeground', 'debugView.exceptionLabelBackground'],
  ['debugView.stateLabelForeground', 'debugView.stateLabelBackground'],
  ['editor.foreground', 'debugExceptionWidget.background'],
  ['editor.inlineValuesForeground', 'editor.inlineValuesBackground'],
  ['editorInlayHint.foreground', 'editorInlayHint.background'],
  ['textPreformat.foreground', 'textPreformat.background'],
  ['chat.slashCommandForeground', 'chat.slashCommandBackground'],
  ['editorHint.foreground', 'editor.background'],
  ['tab.unfocusedActiveForeground', 'editor.background'],
  ['activityBarTop.inactiveForeground', 'sideBar.background'],
  ['foreground', 'list.dropBackground', 'sideBar.background'],
  ['editorSuggestWidget.selectedIconForeground', 'editorSuggestWidget.selectedBackground'],
  ['quickInputList.focusIconForeground', 'quickInputList.focusBackground'],
];
/** Lies over code, so every code colour must stay readable on it. */
const LAYERS = ['merge.currentHeaderBackground', 'merge.currentContentBackground', 'merge.incomingHeaderBackground', 'merge.incomingContentBackground', 'merge.commonHeaderBackground', 'merge.commonContentBackground', 'mergeEditor.change.background', 'mergeEditor.change.word.background', 'mergeEditor.changeBase.background', 'mergeEditor.changeBase.word.background', 'mergeEditor.conflictingLines.background', 'editor.stackFrameHighlightBackground', 'editor.focusedStackFrameHighlightBackground', 'editor.rangeHighlightBackground', 'editor.hoverHighlightBackground', 'editor.findRangeHighlightBackground', 'editor.linkedEditingBackground', 'editor.snippetTabstopHighlightBackground', 'diffEditor.unchangedCodeBackground'];

test('words can be read in every part of the window', () => {
  for (const { label, c, theme } of each) {
    const get = (name) => theme.colors[name] ?? assert.fail(`${label}: ${name} has no colour`);
    for (const [word, behind, ground = 'editor.background'] of WORDS) {
      const found = contrast(channels(get(word)), over(get(behind), get(ground)));
      assert.ok(found >= 4.5, `${label}: ${word} on ${behind} is ${found.toFixed(2)}`);
    }
    for (const layer of LAYERS) {
      const under = over(get(layer), c.ground);
      for (const word of ['ink', 'mark', 'comment', 'keyword', 'storage', 'string', 'tag', 'type', 'function', 'number', 'attr']) {
        const found = contrast(channels(c[word]), under);
        const least = word === 'ink' ? 4.5 : 3;
        assert.ok(found >= least, `${label}: ${word} on ${layer} is ${found.toFixed(2)}`);
      }
    }
  }
});

test('the two sides of a merge conflict differ', () => {
  for (const { label, theme } of each) assert.notEqual(theme.colors['merge.currentHeaderBackground'], theme.colors['merge.incomingHeaderBackground'], label);
});

test('the first lines of the source control graph differ from the main line', () => {
  for (const { label, theme } of each) for (const line of [1, 2, 3, 4]) assert.notEqual(theme.colors[`scmGraph.foreground${line}`], theme.colors['scmGraph.historyItemRefColor'], `${label} ${line}`);
});

test('every colour of a file is a real one', () => {
  for (const { label, theme } of each) for (const [name, colour] of Object.entries(theme.colors)) assert.match(colour, /^#[0-9a-f]{6}([0-9a-f]{2})?$/, `${label} ${name}`);
});
