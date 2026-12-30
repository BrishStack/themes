# BrishStack Themes

Three themes for VS Code, each in dark and light. Made to be easy to read for a whole day of work.

| Theme | Choose it for |
| --- | --- |
| **Official** | Calm blues, with one warm colour for text and numbers |
| **Raindrops** | More colour: one from the logo of each BrishStack library |
| **Lightning** | High contrast, and code colours that stay apart with colour blindness |

## Official

![BrishStack Official Dark](images/official-dark.png)
![BrishStack Official Light](images/official-light.png)

## Raindrops

![BrishStack Raindrops Dark](images/raindrops-dark.png)
![BrishStack Raindrops Light](images/raindrops-light.png)

## Lightning

![BrishStack Lightning Dark](images/lightning-dark.png)
![BrishStack Lightning Light](images/lightning-light.png)

## Use it

1. Install **BrishStack Themes** from the Extensions view.
2. Open the Command Palette and run **Preferences: Color Theme**.
3. Choose one of the six themes whose names start with **BrishStack**.

To follow the light and dark mode of your computer, add this to your settings:

```json
{
  "window.autoDetectColorScheme": true,
  "workbench.preferredDarkColorTheme": "BrishStack Official Dark",
  "workbench.preferredLightColorTheme": "BrishStack Official Light"
}
```

## Vue, Svelte, Astro and other files

VS Code does not know every language by itself. Without the extension of a language, its files stay plain in every theme.
Install the one you need, and our colours follow:

| Files | Extension |
| --- | --- |
| Vue | [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) |
| Svelte | [Svelte for VS Code](https://marketplace.visualstudio.com/items?itemName=svelte.svelte-vscode) |
| Astro | [Astro](https://marketplace.visualstudio.com/items?itemName=astro-build.astro-vscode) |
| Angular templates | [Angular Language Service](https://marketplace.visualstudio.com/items?itemName=Angular.ng-template) |
| MDX | [MDX](https://marketplace.visualstudio.com/items?itemName=unifiedjs.vscode-mdx) |
| Blade | [Laravel Blade Snippets](https://marketplace.visualstudio.com/items?itemName=onecentlin.laravel-blade) |
| Twig | [Twig Language 2](https://marketplace.visualstudio.com/items?itemName=mblode.twig-language-2) |
| Liquid | [Shopify Liquid](https://marketplace.visualstudio.com/items?itemName=Shopify.theme-check-vscode) |
| Stylus | [stylus](https://marketplace.visualstudio.com/items?itemName=sysoev.language-stylus) |
| GraphQL | [GraphQL: Syntax Highlighting](https://marketplace.visualstudio.com/items?itemName=GraphQL.vscode-graphql-syntax) |
| Prisma | [Prisma](https://marketplace.visualstudio.com/items?itemName=Prisma.prisma) |
| TOML | [Even Better TOML](https://marketplace.visualstudio.com/items?itemName=tamasfe.even-better-toml) |
| Terraform | [HashiCorp Terraform](https://marketplace.visualstudio.com/items?itemName=HashiCorp.terraform) |

For another language, search its name in the Extensions view. These extensions are made by others, not by us.

## Cursive

Official and Raindrops use italics for comments, words such as `import` and `return`, and attributes. How they look depends
on your font. The pictures of these two themes show [Cascadia Code](https://github.com/microsoft/cascadia-code), which is free and has handwriting
for italics. Install the font, then add:

```json
{
  "editor.fontFamily": "Cascadia Code",
  "editor.fontLigatures": "'calt', 'ss01'"
}
```

No italics? Add this:

```json
{
  "editor.tokenColorCustomizations": {
    "[BrishStack*]": {
      "textMateRules": [
        {
          "scope": [
            "comment",
            "punctuation.definition.comment",
            "markup.quote",
            "keyword.control",
            "storage.modifier",
            "variable.language",
            "entity.other.attribute-name.html",
            "entity.other.attribute-name.jsx",
            "entity.other.attribute-name.tsx",
            "entity.other.attribute-name.js",
            "entity.other.attribute-name.ts",
            "entity.other.attribute-name.svelte",
            "entity.other.attribute-name.class.svelte",
            "entity.name.type.svelte",
            "entity.other.attribute-name.astro",
            "entity.other.attribute-name.tag.pug",
            "entity.other.attribute-name.xml",
            "entity.other.attribute-name.localname.xml",
            "entity.other.attribute-name.namespace.xml",
            "entity.other.attribute-name.handlebars",
            "entity.name.function.decorator",
            "punctuation.decorator"
          ],
          "settings": { "fontStyle": "" }
        }
      ]
    }
  }
}
```

## Easy to read

A test checks these for all six themes before each release:

- Words have a contrast of at least 4.5 to 1 on the code, the side bar, and the current, selected and hovered lines.
- In Lightning, words have at least 7 to 1 on the code background.
- In Lightning, the main code colours stay clearly different in a simulation of protanopia, deuteranopia and tritanopia.

A simulation is not the same as a person. If something is hard to read for you, please [tell us](https://github.com/BrishStack/themes/issues).

## Change it

All colours are in `colours.mjs`, at the top of the [repository](https://github.com/BrishStack/themes). The files in `vscode/themes/` are
made from it. In the `vscode` folder, run:

```sh
npm install
npm run build
npm test
npm run package
```

## Licence

[MIT](LICENSE)
