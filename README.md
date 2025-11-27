# bun-plugin-replace

A [Bun](https://github.com/oven-sh/bun) build plugin to replace text in artifact files.

[![NPM version][npm-version-image]][npm-url]
[![install size](https://packagephobia.com/badge?p=bun-plugin-replace)](https://packagephobia.com/result?p=bun-plugin-replace)
![NPM Downloads][npm-downloads-image]

## Installation

```sh
bun add -D bun-plugin-replace
```

## Bundler Usage

`bun-plugin-replace` lets you replace text in [`Bun.build`](https://bun.sh/docs/bundler) artifacts.

`pluginReplace` accepts all of the options supported by [replace-in-file](https://www.npmjs.com/package/replace-in-file) except `files` which is provided by the build artifact list.

The required* options are `from` which can be a string or a RegExp, and `to` which can be a string or a callback function.

```ts
import { pluginReplace } from 'bun-plugin-replace';

await Bun.build({
  // ...
  plugins: [
    pluginReplace({
      from: "replace this once",
      to: "replace with this",
    }),
    pluginReplace({
      from: /replace every (thing|occurrence|instance)/g,
      to: "replaced $1",
    }),
  ],
});
```

## Development

### Setup

```bash
git clone https://github.com/sparr/bun-plugin-replace.git
cd bun-plugin-replace
bun install
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

[npm-version-image]: https://img.shields.io/npm/v/bun-plugin-replace.svg
[npm-url]: https://npmjs.org/package/bun-plugin-replace
[npm-downloads-image]: https://img.shields.io/npm/dm/bun-plugin-replace.svg
