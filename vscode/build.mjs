// Writes `themes/*.json` from `../colours.mjs`: npm run build
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { themes } from '../colours.mjs';

const title = (word) => word[0].toUpperCase() + word.slice(1);

/** The colours of the window. */
function colors(c, highContrast) {
  const brackets = highContrast ? [c.ink, c.number, c.function] : [c.mark, c.storage === c.keyword ? c.keyword : c.storage, c.type];
  const terminal = { Black: c.line, Red: c.del, Green: c.green, Yellow: c.warn, Blue: c.blue, Magenta: c.magenta, Cyan: c.cyan, White: c.ink };
  const incoming = highContrast ? c.magenta : c.info; // In Lightning, info is the colour of add.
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
    // Merge conflicts: current, incoming, and what both had.
    [`${c.add}33`, 'merge.currentHeaderBackground mergeEditor.change.word.background'],
    [`${c.add}1a`, 'merge.currentContentBackground mergeEditor.change.background'],
    [`${incoming}33`, 'merge.incomingHeaderBackground'],
    [`${incoming}1a`, 'merge.incomingContentBackground'],
    [`${c.comment}33`, 'merge.commonHeaderBackground diffEditor.diagonalFill'],
    [`${c.comment}1a`, 'merge.commonContentBackground diffEditor.unchangedCodeBackground editor.findRangeHighlightBackground'],
    [`${c.del}33`, 'mergeEditor.changeBase.word.background'],
    [`${c.del}1a`, 'mergeEditor.changeBase.background'],
    [`${c.warn}26`, 'mergeEditor.conflictingLines.background'],
    [c.warn, 'mergeEditor.conflict.unhandledFocused.border mergeEditor.conflict.unhandled.minimapOverViewRuler'],
    [`${c.warn}80`, 'mergeEditor.conflict.unhandledUnfocused.border'],
    [c.comment, 'mergeEditor.conflict.handledFocused.border mergeEditor.conflict.handled.minimapOverViewRuler diffEditor.move.border'],
    [`${c.comment}66`, 'mergeEditor.conflict.handledUnfocused.border editorWhitespace.foreground'],
    [c.accent, 'diffEditor.moveActive.border'],
    // Debugging.
    [c.side, 'debugToolBar.background debugExceptionWidget.background'],
    [`${c.warn}26`, 'editor.stackFrameHighlightBackground'],
    [`${c.add}26`, 'editor.focusedStackFrameHighlightBackground'],
    [c.add, 'debugIcon.startForeground debugIcon.restartForeground debugIcon.breakpointStackframeForeground'],
    [c.info, 'debugIcon.pauseForeground debugIcon.continueForeground debugIcon.stepOverForeground debugIcon.stepIntoForeground debugIcon.stepOutForeground debugIcon.stepBackForeground debugConsole.infoForeground'],
    [c.warn, 'debugIcon.breakpointCurrentStackframeForeground debugConsole.warningForeground'],
    [c.del, 'debugIcon.breakpointForeground debugIcon.stopForeground debugIcon.disconnectForeground debugExceptionWidget.border debugView.exceptionLabelBackground debugTokenExpression.error debugConsole.errorForeground'],
    [c.comment, 'debugIcon.breakpointDisabledForeground debugIcon.breakpointUnverifiedForeground debugTokenExpression.value editor.inlineValuesForeground'],
    [c.hl, 'editor.inlineValuesBackground editorInlayHint.background'],
    [c.ground, 'debugView.exceptionLabelForeground'],
    [c.sel, 'debugView.stateLabelBackground'],
    [c.ink, 'debugView.stateLabelForeground'],
    [`${c.info}66`, 'debugView.valueChangedHighlight'],
    [c.attr, 'debugTokenExpression.name'],
    [c.type, 'debugTokenExpression.type'],
    [c.string, 'debugTokenExpression.string'],
    [c.number, 'debugTokenExpression.number debugTokenExpression.boolean'],
    // Icons of suggestions and the outline: the colour the thing has in code.
    [c.type, 'symbolIcon.classForeground symbolIcon.interfaceForeground symbolIcon.structForeground symbolIcon.enumeratorForeground symbolIcon.typeParameterForeground symbolIcon.moduleForeground symbolIcon.namespaceForeground symbolIcon.packageForeground'],
    [c.function, 'symbolIcon.functionForeground symbolIcon.methodForeground symbolIcon.constructorForeground'],
    [c.attr, 'symbolIcon.fieldForeground symbolIcon.propertyForeground symbolIcon.keyForeground symbolIcon.variableForeground'],
    [c.number, 'symbolIcon.enumeratorMemberForeground symbolIcon.constantForeground symbolIcon.numberForeground symbolIcon.booleanForeground symbolIcon.nullForeground symbolIcon.unitForeground'],
    [c.string, 'symbolIcon.stringForeground'],
    [c.keyword, 'symbolIcon.keywordForeground'],
    [c.storage, 'symbolIcon.eventForeground'],
    // Source control graph and charts: lines that stay apart.
    [c.blue, 'scmGraph.foreground5 charts.blue chart.line'],
    [c.magenta, 'scmGraph.foreground1 charts.purple scmGraph.historyItemRemoteRefColor'],
    [c.warn, 'scmGraph.foreground2 charts.yellow scmGraph.historyItemBaseRefColor'],
    [c.green, 'scmGraph.foreground3 charts.green'],
    [c.del, 'scmGraph.foreground4 charts.red scmGraph.historyItemHoverDeletionsForeground'],
    [c.info, 'scmGraph.historyItemRefColor'],
    [c.add, 'scmGraph.historyItemHoverAdditionsForeground'],
    [c.ground, 'scmGraph.historyItemHoverLabelForeground'],
    [c.number, 'charts.orange'],
    [c.comment, 'chart.axis'],
    [c.line, 'chart.guide'],
    // Dragging, and places the editor points at.
    [`${c.focus}33`, 'list.dropBackground editorGroup.dropBackground sideBar.dropBackground panelSection.dropBackground terminal.dropBackground editor.linkedEditingBackground editor.snippetTabstopHighlightBackground'],
    [`${c.focus}1a`, 'editor.rangeHighlightBackground editor.hoverHighlightBackground notebook.symbolHighlightBackground'],
    [c.focus, 'editor.snippetFinalTabstopHighlightBorder interactive.activeCodeBorder textBlockQuote.border'],
    [`${c.accent}99`, 'editorOverviewRuler.findMatchForeground'],
    [`${c.comment}99`, 'editorOverviewRuler.selectionHighlightForeground editorOverviewRuler.wordHighlightForeground editorOverviewRuler.wordHighlightStrongForeground editorOverviewRuler.bracketMatchForeground terminalOverviewRuler.cursorForeground'],
    [`${c.accent}99`, 'terminalOverviewRuler.findMatchForeground'],
    // Status bar and badges.
    [`${c.statusInk}1f`, 'statusBarItem.hoverBackground statusBarItem.compactHoverBackground statusBarItem.prominentBackground'],
    [`${c.statusInk}29`, 'statusBarItem.activeBackground'],
    [c.del, 'statusBarItem.errorBackground statusBarItem.errorHoverBackground statusBarItem.offlineBackground statusBarItem.offlineHoverBackground activityErrorBadge.background'],
    [c.warn, 'statusBarItem.warningBackground statusBarItem.warningHoverBackground activityWarningBadge.background'],
    [c.ground, 'statusBarItem.errorForeground statusBarItem.errorHoverForeground statusBarItem.offlineForeground statusBarItem.offlineHoverForeground activityErrorBadge.foreground statusBarItem.warningForeground statusBarItem.warningHoverForeground activityWarningBadge.foreground'],
    [c.sel, 'profileBadge.background'],
    [c.ink, 'profileBadge.foreground'],
    // Tabs and bars.
    [c.warn, 'tab.activeModifiedBorder tab.inactiveModifiedBorder tab.unfocusedActiveModifiedBorder tab.unfocusedInactiveModifiedBorder'],
    [c.ink, 'tab.unfocusedActiveForeground'],
    [c.icon, 'activityBarTop.foreground'],
    [c.accent, 'activityBarTop.activeBorder'],
    [highContrast ? c.ink : c.comment, 'activityBarTop.inactiveForeground'],
    [c.side, 'panelSectionHeader.background multiDiffEditor.headerBackground'],
    [c.hl, 'quickInputTitle.background'],
    [c.hover, 'toolbar.hoverBackground inputOption.hoverBackground terminalStickyScrollHover.background notebook.cellStatusBarItemHoverBackground'],
    [c.line, 'pickerGroup.border panelInput.border multiDiffEditor.border tree.tableColumnsBorder simpleFindWidget.sashBorder interactive.inactiveCodeBorder notebook.cellToolbarSeparator welcomePage.tileBorder textSeparator.foreground'],
    [c.comment, 'editorHint.foreground list.deemphasizedForeground terminal.initialHintForeground testing.iconUnset testing.iconSkipped extensionIcon.privateForeground'],
    [c.warn, 'list.invalidItemForeground settings.modifiedItemIndicator extensionIcon.starForeground mcpIcon.starForeground'],
    [c.del, 'listFilterWidget.noMatchesOutline minimap.errorHighlight'],
    [c.info, 'editorLightBulbAutoFix.foreground'],
    [c.green, 'extensionIcon.preReleaseForeground'],
    [c.magenta, 'extensionIcon.sponsorForeground'],
    [c.heading, 'settings.headerForeground walkthrough.stepTitle.foreground'],
    // Terminal marks beside each command.
    [c.comment, 'terminalCommandDecoration.defaultBackground'],
    [c.add, 'terminalCommandDecoration.successBackground'],
    [c.del, 'terminalCommandDecoration.errorBackground'],
    // Markdown, hovers and guides.
    [c.ink, 'strongForeground editorSuggestWidget.selectedIconForeground quickInputList.focusIconForeground'],
    [c.string, 'textPreformat.foreground'],
    [c.hl, 'textPreformat.background textBlockQuote.background textCodeBlock.background walkThrough.embeddedEditorBackground'],
    // Chat.
    [c.line, 'chat.requestBorder chat.requestCodeBorder chat.checkpointSeparator'],
    [c.sel, 'chat.slashCommandBackground chat.avatarBackground'],
    [c.link, 'chat.slashCommandForeground'],
    [c.warn, 'chat.editedFileForeground chat.mcpCompatibilityWarningForeground agentSessionNeedsInput.foreground agentsCIBanner.border'],
    [c.add, 'chat.linesAddedForeground'],
    [c.del, 'chat.linesRemovedForeground'],
    [c.ink, 'chat.thinkingShimmer'],
  ].flatMap(([colour, names]) => names.split(' ').map((name) => [name, colour]));
  for (const [name, colour] of Object.entries(terminal)) {
    all.push([`terminal.ansi${name}`, colour], [`terminal.ansiBright${name}`, name === 'Black' ? c.comment : colour]);
  }
  for (let level = 0; level < 6; level++) all.push([`editorBracketHighlight.foreground${level + 1}`, brackets[level % 3]]);
  if (highContrast) {
    for (const name of ['contrastBorder', 'merge.border', 'editor.lineHighlightBorder', 'editor.wordHighlightBorder', 'editor.wordHighlightStrongBorder', 'editor.selectionHighlightBorder']) all.push([name, c.line]);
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
    rule(c.keyword, 'keyword, keyword.operator.new, keyword.operator.expression, keyword.operator.logical.python, punctuation.definition.keyword, storage.type.function.arrow, entity.name.tag.yaml, markup.heading, entity.name.section, meta.diff.range, meta.diff.range punctuation', highContrast && 'bold'),
    rule(c.storage, 'storage, storage.type, storage.modifier, variable.language, support.variable.magic, support.variable.automatic', highContrast && 'bold'),
    rule(c.string, 'string, punctuation.definition.string, markup.inline.raw, markup.inserted.link, constant.other.symbol, variable.other.enummember.hcl'),
    rule(c.type, 'entity.name.type, entity.name.class, entity.other.inherited-class, entity.name.namespace, support.type, support.class, storage.type.php, keyword.other.type.php, support.other.namespace, support.attribute, entity.name.package, entity.name.scope-resolution, fenced_code.block.language'),
    rule(c.tag, 'entity.name.tag, support.class.component, meta.selector.stylus'),
    rule(c.link, 'markup.underline.link'),
    rule(c.function, 'entity.name.function, support.function, meta.function-call.generic'),
    rule(c.storage, 'entity.name.function.decorator, punctuation.decorator'),
    rule(c.number, 'constant.numeric, constant.language, constant.other, constant.character, constant.character.entity punctuation, support.constant, keyword.other.unit, string.regexp, variable.other.constant.property, variable.other.enummember, variable.other.constant.ruby, variable.other.constant.go, variable.other.constant.c, entity.other.keyframe-offset, punctuation.definition.list.begin.markdown'),
    rule(c.attr, 'entity.other.attribute-name, support.type.property-name, support.type.vendored.property-name, meta.object-literal.key, variable.css, variable.argument.css, variable.scss, variable.stylus, variable.other.readwrite.less, variable.other.readwrite.less punctuation, support.other.variable.less, entity.name.type.svelte, entity.other.attribute-name variable.parameter.handlebars, entity.name.label'),
    // Template braces, which their grammars call functions and constants.
    rule(c.mark, 'support.function.construct.begin.blade, support.function.construct.end.blade, begin.bracket.round.blade, end.bracket.round.blade, support.constant.handlebars, constant.name.attribute.tag.pug, entity.other.attribute-name.handlebars, string.interpolated.pug, string.other.begin, string.other.end, string.other.strong, string.other.emphasis, other.source.dart'),
    rule(c.ink, 'control.block.expression.ng entity.name.type.ts'),
    rule(c.comment, 'meta.diff.header, meta.diff.index'),
    rule(c.comment, 'comment, punctuation.definition.comment, markup.quote', 'italic'),
    rule(c.add, 'markup.inserted, meta.diff.header.to-file'),
    rule(c.del, 'markup.deleted, meta.diff.header.from-file, invalid'),
    rule('', 'markup.bold', 'bold'),
    rule('', 'markup.italic', 'italic'),
    rule('', 'markup.strikethrough', 'strikethrough'),
    // Handwriting, in a font that has it.
    ...(highContrast ? [] : [rule('', 'keyword.control, storage.modifier, variable.language, entity.other.attribute-name.html, entity.other.attribute-name.jsx, entity.other.attribute-name.tsx, entity.other.attribute-name.js, entity.other.attribute-name.ts, entity.other.attribute-name.svelte, entity.other.attribute-name.class.svelte, entity.name.type.svelte, entity.other.attribute-name.astro, entity.other.attribute-name.tag.pug, entity.other.attribute-name.xml, entity.other.attribute-name.localname.xml, entity.other.attribute-name.namespace.xml, entity.other.attribute-name.handlebars, entity.name.function.decorator, punctuation.decorator', 'italic')]),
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
