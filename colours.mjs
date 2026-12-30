// Every colour of the three themes. The `build.mjs` of each editor turns them into its files.
//
// Grounds:  ground (code), side (bars), hl (current line), sel (selected row), hover, line (borders)
// Bar:      status, statusInk
// Interface: accent (cursor, active tab), button (and badges), icon, heading, focus, link
// Overlays: select, word, find, as a colour with its strength
// Code:     ink, mark (punctuation), comment, keyword, storage, string, tag, type, function, number, attr
// States:   add, del, warn, info. Terminal: green, magenta, cyan, blue

export const themes = {
  // The blues of the BrishStack logo, and one warm colour for values.
  official: {
    dark: {
      ground: '#1d2c3b', side: '#182532', hl: '#233445', sel: '#294159', hover: '#213243', line: '#2d4256',
      status: '#35506b', statusInk: '#e3eef5', accent: '#f0cf94', button: '#f0cf94', icon: '#d5dee6', heading: '#72bfe8', focus: '#72bfe8', link: '#72bfe8',
      select: '#1c6ea88c', word: '#1c6ea873', find: '#f0cf9433',
      ink: '#d5dee6', mark: '#9db0c1', comment: '#a0b1c0', keyword: '#72bfe8', storage: '#72bfe8', string: '#f0cf94', tag: '#72bfe8',
      type: '#a9c4ec', function: '#b4e6f7', number: '#f0cf94', attr: '#b3c7d9',
      add: '#9fd8b4', del: '#ff9aa8', warn: '#f0cf94', info: '#72bfe8', green: '#9fd8b4', magenta: '#cdb9f2', cyan: '#b4e6f7', blue: '#72bfe8',
    },
    light: {
      ground: '#fafcfd', side: '#eef5f9', hl: '#f0f6fa', sel: '#deeef6', hover: '#e8f2f8', line: '#d3e3ec',
      status: '#24425f', statusInk: '#c9e8f3', accent: '#8a5300', button: '#1c6ea8', icon: '#24333f', heading: '#1f5fa8', focus: '#1c6ea8', link: '#1f5fa8',
      select: '#7dbfe066', word: '#7dbfe04d', find: '#d9a24a40',
      ink: '#24333f', mark: '#54697c', comment: '#586b7b', keyword: '#1f5fa8', storage: '#1f5fa8', string: '#8a5300', tag: '#1f5fa8',
      type: '#4a5f95', function: '#00708a', number: '#8a5300', attr: '#3d566e',
      add: '#1d6b4a', del: '#a3123a', warn: '#8a5300', info: '#1f5fa8', green: '#1d6b4a', magenta: '#6b4a9c', cyan: '#00708a', blue: '#1f5fa8',
    },
  },
  // One colour from the logo of each BrishStack library.
  raindrops: {
    dark: {
      ground: '#222537', side: '#191b28', hl: '#272a3b', sel: '#322e54', hover: '#2a2a45', line: '#373a50',
      status: '#3d3670', statusInk: '#ece8ff', accent: '#ff86c0', button: '#ff86c0', icon: '#ff86c0', heading: '#8fe0f0', focus: '#b9a6ff', link: '#79b3ff',
      select: '#b9a6ff47', word: '#79b3ff33', find: '#f3c46c33',
      ink: '#dde0ec', mark: '#a9aec4', comment: '#a0a5ba', keyword: '#ff86c0', storage: '#b9a6ff', string: '#b3df72', tag: '#58d6c6',
      type: '#8fe0f0', function: '#79b3ff', number: '#ff9b7d', attr: '#f3c46c',
      add: '#b3df72', del: '#ff8093', warn: '#f3c46c', info: '#8fe0f0', green: '#b3df72', magenta: '#ff86c0', cyan: '#8fe0f0', blue: '#79b3ff',
    },
    light: {
      ground: '#fcfbfe', side: '#f4f2fc', hl: '#f5f4ff', sel: '#e6e0fb', hover: '#eeeafc', line: '#dedaf0',
      status: '#e4dcff', statusInk: '#4a1bb0', accent: '#ad1a86', button: '#ad1a86', icon: '#ad1a86', heading: '#14507f', focus: '#5f2fd0', link: '#1f49cf',
      select: '#5f2fd02b', word: '#1f49cf26', find: '#f3a92e40',
      ink: '#262a3c', mark: '#535870', comment: '#565b6c', keyword: '#ad1a86', storage: '#5f2fd0', string: '#036245', tag: '#0a6370',
      type: '#14507f', function: '#1f49cf', number: '#b0321c', attr: '#8a4a00',
      add: '#036245', del: '#a3123a', warn: '#8a4a00', info: '#14507f', green: '#036245', magenta: '#ad1a86', cyan: '#0a6370', blue: '#1f49cf',
    },
  },
  // High contrast. The code colours stay apart in the three main kinds of colour blindness; the test checks it.
  lightning: {
    dark: {
      ground: '#000000', side: '#000000', hl: '#000000', sel: '#33206b', hover: '#1c1238', line: '#a98aff',
      status: '#33206b', statusInk: '#ffffff', accent: '#fde047', button: '#fde047', icon: '#f1f3f8', heading: '#f1f3f8', focus: '#fde047', link: '#97dcfd',
      select: '#33206b', word: '#33206b', find: '#5a4a00',
      ink: '#f1f3f8', mark: '#f1f3f8', comment: '#bcc0cc', keyword: '#ffc1ad', storage: '#ffc1ad', string: '#a3e635', tag: '#39a7c1',
      type: '#39a7c1', function: '#b089f4', number: '#ff8864', attr: '#f1f3f8',
      add: '#97dcfd', del: '#ffb199', warn: '#fde047', info: '#97dcfd', green: '#a3e635', magenta: '#ff9ad5', cyan: '#39a7c1', blue: '#b089f4',
    },
    light: {
      ground: '#ffffff', side: '#ffffff', hl: '#ffffff', sel: '#dcd6fa', hover: '#f0edff', line: '#5b21d6',
      status: '#5b21d6', statusInk: '#ffffff', accent: '#7a3700', button: '#5b21d6', icon: '#000000', heading: '#000000', focus: '#7a3700', link: '#1a3fd6',
      select: '#dcd6fa', word: '#dcd6fa', find: '#ffe08a',
      ink: '#000000', mark: '#000000', comment: '#484c58', keyword: '#6140ac', storage: '#6140ac', string: '#02432f', tag: '#321276',
      type: '#321276', function: '#1a3fd6', number: '#622d02', attr: '#000000',
      add: '#1a3fd6', del: '#a3123a', warn: '#7a3700', info: '#1a3fd6', green: '#02432f', magenta: '#8a0f6b', cyan: '#0a4a5c', blue: '#1a3fd6',
    },
  },
};
