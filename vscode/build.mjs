// Writes `themes/*.json` from `../colours.mjs`: npm run build
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { themes } from '../colours.mjs';

const title = (word) => word[0].toUpperCase() + word.slice(1);

/** The colours of the window. */
function colors(c, highContrast) {
  const brackets = highContrast ? [c.ink, c.number, c.function] : [c.mark, c.storage === c.keyword ? c.keyword : c.storage, c.type];
  const terminal = { Black: c.line, Red: c.del, Green: c.green, Yellow: c.warn, Blue: c.blue, Magenta: c.magenta, Cyan: c.cyan, White: c.ink };
  const all = [
    [c.ink, 'foreground editor.foreground sideBar.foreground titleBar.activeForeground tab.activeForeground panelTitle.activeForeground list.activeSelectionForeground list.inactiveSelectionForeground list.hoverForeground list.focusForeground input.foreground dropdown.foreground checkbox.foreground menu.foreground menu.selectionForeground menubar.selectionForeground quickInput.foreground quickInputList.focusForeground notifications.foreground editorWidget.foreground editorHoverWidget.foreground editorSuggestWidget.foreground editorSuggestWidget.selectedForeground peekViewResult.fileForeground peekViewResult.selectionForeground peekViewTitleLabel.foreground breadcrumb.focusForeground breadcrumb.activeSelectionForeground terminal.foreground keybindingLabel.foreground button.secondaryForeground icon.foreground commandCenter.foreground commandCenter.activeForeground sideBarSectionHeader.foreground'],
    [c.comment, 'descriptionForeground disabledForeground editorLineNumber.foreground tab.inactiveForeground tab.unfocusedInactiveForeground panelTitle.inactiveForeground titleBar.inactiveForeground breadcrumb.foreground input.placeholderForeground editorCodeLens.foreground editorInlayHint.foreground editorGhostText.foreground peekViewTitleDescription.foreground peekViewResult.lineForeground gitDecoration.ignoredResourceForeground'],
    [highContrast ? c.ink : c.comment, 'activityBar.inactiveForeground'],
    [c.icon, 'activityBar.foreground'],
    [c.heading, 'sideBarTitle.foreground sideBarSectionHeader.foreground pickerGroup.foreground'],
    [c.link, 'textLink.foreground textLink.activeForeground editorLink.activeForeground notificationLink.foreground list.highlightForeground list.focusHighlightForeground editorSuggestWidget.highlightForeground editorSuggestWidget.focusHighlightForeground'],
    [c.accent, 'editorCursor.foreground terminalCursor.foreground tab.activeBorderTop activityBar.activeBorder panelTitle.activeBorder inputOption.activeForeground'],
    [c.button, 'activityBarBadge.background badge.background progressBar.background button.background extensionButton.prominentBackground'],
    [c.ground, 'activityBarBadge.foreground badge.foreground button.foreground extensionButton.prominentForeground'],
    [highContrast ? c.ink : c.accent, 'editorLineNumber.activeForeground'],
    [c.focus, 'focusBorder editorBracketMatch.border editorIndentGuide.activeBackground1 inputOption.activeBorder'],
    [c.ground, 'editor.background editorGutter.background tab.activeBackground breadcrumb.background panel.background terminal.background input.background dropdown.background checkbox.background peekViewEditor.background'],
    [c.side, 'sideBar.background sideBarSectionHeader.background activityBar.background titleBar.activeBackground titleBar.inactiveBackground editorGroupHeader.tabsBackground editorGroupHeader.noTabsBackground tab.inactiveBackground editorWidget.background editorHoverWidget.background editorSuggestWidget.background menu.background dropdown.listBackground quickInput.background notifications.background notificationCenterHeader.background peekViewResult.background peekViewTitle.background commandCenter.background editorStickyScroll.background'],
    [c.hl, 'editor.lineHighlightBackground'],
    [c.sel, 'list.activeSelectionBackground list.inactiveSelectionBackground list.focusBackground editorSuggestWidget.selectedBackground quickInputList.focusBackground menu.selectionBackground menubar.selectionBackground peekViewResult.selectionBackground editorBracketMatch.background inputOption.activeBackground button.secondaryBackground keybindingLabel.background'],
    [c.hover, 'list.hoverBackground tab.hoverBackground commandCenter.activeBackground editorStickyScrollHover.background button.secondaryHoverBackground'],
    [c.line, 'sideBar.border sideBarSectionHeader.border activityBar.border titleBar.border tab.border editorGroupHeader.tabsBorder editorGroup.border panel.border editorWidget.border editorHoverWidget.border editorSuggestWidget.border menu.border menu.separatorBackground dropdown.border checkbox.border input.border notifications.border notificationCenter.border notificationToast.border peekView.border commandCenter.border editorIndentGuide.background1 editorRuler.foreground tree.indentGuidesStroke editorOverviewRuler.border keybindingLabel.border keybindingLabel.bottomBorder widget.border'],
    [c.status, 'statusBar.background statusBar.noFolderBackground statusBar.debuggingBackground statusBarItem.remoteBackground statusBar.border'],
    [c.statusInk, 'statusBar.foreground statusBar.noFolderForeground statusBar.debuggingForeground statusBarItem.remoteForeground'],
    [c.select, 'editor.selectionBackground terminal.selectionBackground'],
    [c.word, 'editor.wordHighlightBackground editor.wordHighlightStrongBackground editor.selectionHighlightBackground'],
    [c.find, 'editor.findMatchBackground editor.findMatchHighlightBackground terminal.findMatchBackground terminal.findMatchHighlightBackground peekViewEditor.matchHighlightBackground peekViewResult.matchHighlightBackground'],
    [c.accent, 'editor.findMatchBorder'],
    [c.del, 'errorForeground editorError.foreground list.errorForeground gitDecoration.deletedResourceForeground gitDecoration.stageDeletedResourceForeground editorGutter.deletedBackground problemsErrorIcon.foreground inputValidation.errorBorder notificationsErrorIcon.foreground editorBracketHighlight.unexpectedBracket.foreground testing.iconFailed editorOverviewRuler.errorForeground'],
    [c.warn, 'editorWarning.foreground list.warningForeground gitDecoration.modifiedResourceForeground gitDecoration.stageModifiedResourceForeground editorGutter.modifiedBackground problemsWarningIcon.foreground inputValidation.warningBorder notificationsWarningIcon.foreground editorLightBulb.foreground editorOverviewRuler.warningForeground'],
    [c.info, 'editorInfo.foreground problemsInfoIcon.foreground inputValidation.infoBorder notificationsInfoIcon.foreground gitDecoration.renamedResourceForeground gitDecoration.submoduleResourceForeground'],
    [c.add, 'gitDecoration.addedResourceForeground gitDecoration.untrackedResourceForeground editorGutter.addedBackground testing.iconPassed'],
    [c.magenta, 'gitDecoration.conflictingResourceForeground'],
    [c.side, 'inputValidation.errorBackground inputValidation.warningBackground inputValidation.infoBackground'],
    [`${c.add}26`, 'diffEditor.insertedTextBackground'],
    [`${c.add}14`, 'diffEditor.insertedLineBackground'],
    [`${c.del}26`, 'diffEditor.removedTextBackground'],
    [`${c.del}14`, 'diffEditor.removedLineBackground'],
    [`${c.comment}40`, 'scrollbarSlider.background'],
    [`${c.comment}66`, 'scrollbarSlider.hoverBackground minimapSlider.hoverBackground'],
    [`${c.comment}80`, 'scrollbarSlider.activeBackground minimapSlider.activeBackground'],
  ].flatMap(([colour, names]) => names.split(' ').map((name) => [name, colour]));
  for (const [name, colour] of Object.entries(terminal)) {
    all.push([`terminal.ansi${name}`, colour], [`terminal.ansiBright${name}`, name === 'Black' ? c.comment : colour]);
  }
  for (let level = 0; level < 6; level++) all.push([`editorBracketHighlight.foreground${level + 1}`, brackets[level % 3]]);
  if (highContrast) {
    for (const name of ['contrastBorder', 'editor.lineHighlightBorder', 'editor.wordHighlightBorder', 'editor.wordHighlightStrongBorder', 'editor.selectionHighlightBorder']) all.push([name, c.line]);
    all.push(['contrastActiveBorder', c.focus], ['editor.findMatchHighlightBorder', c.accent], ['diffEditor.insertedTextBorder', c.add], ['diffEditor.removedTextBorder', c.del]);
  }
  return Object.fromEntries(all);
}

/** The colours of code. A more exact scope wins; of two that are the same, the later one. */
function tokenColors(c, highContrast) {
  const rule = (foreground, scope, fontStyle) => ({ scope: scope.split(', '), settings: { ...(foreground && { foreground }), ...(fontStyle && { fontStyle }) } });
  return [
    rule(c.ink, 'variable, variable.other, variable.parameter, meta.template.expression, meta.embedded, meta.jsx.children, string.template meta.template.expression, entity.name.variable'),
    rule(c.mark, 'punctuation, keyword.operator, meta.brace, punctuation.definition.tag'),
    rule(c.keyword, 'keyword, keyword.operator.new, keyword.operator.expression, keyword.operator.logical.python, punctuation.definition.keyword, storage.type.function.arrow, entity.name.tag.yaml, markup.heading, entity.name.section', highContrast && 'bold'),
    rule(c.storage, 'storage, storage.type, storage.modifier, variable.language', highContrast && 'bold'),
    rule(c.string, 'string, punctuation.definition.string, markup.inline.raw, markup.inserted.link, constant.other.symbol'),
    rule(c.type, 'entity.name.type, entity.name.class, entity.other.inherited-class, entity.name.namespace, support.type, support.class, storage.type.php, keyword.other.type.php'),
    rule(c.tag, 'entity.name.tag, support.class.component'),
    rule(c.link, 'markup.underline.link'),
    rule(c.function, 'entity.name.function, support.function, meta.function-call.generic'),
    rule(c.storage, 'entity.name.function.decorator, punctuation.decorator'),
    rule(c.number, 'constant.numeric, constant.language, constant.other, constant.character.escape, support.constant, keyword.other.unit, string.regexp, variable.other.constant.property, punctuation.definition.list.begin.markdown'),
    rule(c.attr, 'entity.other.attribute-name, support.type.property-name, support.type.vendored.property-name, meta.object-literal.key, variable.css, variable.argument.css'),
    rule(c.comment, 'comment, punctuation.definition.comment, markup.quote', 'italic'),
    rule(c.add, 'markup.inserted, meta.diff.header.to-file'),
    rule(c.del, 'markup.deleted, meta.diff.header.from-file, invalid'),
    rule('', 'markup.bold', 'bold'),
    rule('', 'markup.italic', 'italic'),
    // Handwriting, in a font that has it.
    ...(highContrast ? [] : [rule('', 'keyword.control, storage.modifier, variable.language, entity.other.attribute-name.html, entity.other.attribute-name.jsx, entity.other.attribute-name.tsx, entity.other.attribute-name.js, entity.other.attribute-name.ts, entity.name.function.decorator, punctuation.decorator', 'italic')]),
  ];
}

/** What the files hold, by name. */
export const files = Object.fromEntries(
  Object.entries(themes).flatMap(([name, modes]) =>
    Object.entries(modes).map(([mode, c]) => {
      const highContrast = name === 'lightning';
      const type = highContrast ? { dark: 'hcDark', light: 'hcLight' }[mode] : mode;
      const theme = { $schema: 'vscode://schemas/color-theme', name: `BrishStack ${title(name)} ${title(mode)}`, type, semanticHighlighting: true, colors: colors(c, highContrast), tokenColors: tokenColors(c, highContrast) };
      return [`${name}-${mode}.json`, `${JSON.stringify(theme, null, 2)}\n`];
    }),
  ),
);

if (process.argv[1] === import.meta.filename) {
  const folder = join(import.meta.dirname, 'themes');
  mkdirSync(folder, { recursive: true });
  for (const [name, text] of Object.entries(files)) writeFileSync(join(folder, name), text);
}
