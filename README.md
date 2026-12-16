# @kunalnagarco/jquery-peek-a-bar

[![npm version](https://img.shields.io/npm/v/@kunalnagarco/jquery-peek-a-bar.svg)](https://www.npmjs.com/package/@kunalnagarco/jquery-peek-a-bar)
[![Build](https://github.com/kunalnagarco/jquery.peekABar/actions/workflows/ci.yml/badge.svg)](https://github.com/kunalnagarco/jquery.peekABar/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/@kunalnagarco/jquery-peek-a-bar.svg)](./LICENSE)

A jQuery plugin for showing a notification bar at the top or bottom of the page.

**[Live demo](https://kunalnagarco.github.io/jquery.peekABar/)**

- [Installation](#installation)
- [Quick start](#quick-start)
- [Options](#options)
- [Callbacks](#callbacks)
- [Methods](#methods)
- [Page-wide defaults](#page-wide-defaults)
- [TypeScript](#typescript)
- [Accessibility](#accessibility)
- [Security](#security)
- [Compatibility](#compatibility)

## Installation

### With a bundler

```bash
npm install @kunalnagarco/jquery-peek-a-bar jquery
```

```js
import $ from 'jquery';
import '@kunalnagarco/jquery-peek-a-bar';
import '@kunalnagarco/jquery-peek-a-bar/dist/css/jquery.peekabar.css';
```

If the page already has a global `jQuery` when the plugin loads, the plugin
attaches to that one instead of the imported one.

### With script tags

```html
<link
  rel="stylesheet"
  href="https://unpkg.com/@kunalnagarco/jquery-peek-a-bar@5/dist/css/jquery.peekabar.min.css"
/>
<script src="https://unpkg.com/jquery@3/dist/jquery.min.js"></script>
<script src="https://unpkg.com/@kunalnagarco/jquery-peek-a-bar@5/dist/js/jquery.peekabar.min.js"></script>
```

The stylesheet is required: it fixes the bar to the edge of the screen.

## Quick start

```js
const bar = $.peekABar({
  text: 'Your changes were saved.',
  closeButton: true,
  autohide: true,
});

bar.show();
```

`$.peekABar()` creates a hidden bar and returns it. Each call creates a separate
bar. `new $.peekABar()` does the same thing.

## Options

All options are optional.

| Option                 | Type               | Default                | Description                                                                                                                                                                                       |
| ---------------------- | ------------------ | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `html`                 | `string`           | `'Your Message Here'`  | Content of the bar, inserted as [raw HTML](#security).                                                                                                                                            |
| `text`                 | `string`           | `null`                 | Content of the bar as plain text, safe for user input. Used instead of `html` when set.                                                                                                           |
| `autohide`             | `boolean`          | `false`                | Hide the bar automatically after `delay`.                                                                                                                                                         |
| `delay`                | `number`           | `3000`                 | Milliseconds from calling `show()` to the automatic hide, including the time the show animation takes.                                                                                            |
| `pauseOnHover`         | `boolean`          | `false`                | Hold off `autohide` while the pointer or keyboard focus is in the bar. The full `delay` starts again afterwards.                                                                                  |
| `padding`              | `string`           | `'1em'`                | Any CSS `padding` value.                                                                                                                                                                          |
| `backgroundColor`      | `string`           | `'rgb(195, 195, 195)'` | Any CSS `background-color` value.                                                                                                                                                                 |
| `animation.type`       | `string`           | `'slide'`              | `'slide'` or `'fade'`.                                                                                                                                                                            |
| `animation.duration`   | `number \| string` | `'slow'`               | Milliseconds, or a [jQuery speed](https://api.jquery.com/animate/#duration): `'slow'` (600 ms) or `'fast'` (200 ms).                                                                              |
| `cssClass`             | `string`           | `null`                 | Extra class name, or several separated by spaces. `padding`, `backgroundColor` and `opacity` are inline styles, so overriding them from your class needs `!important`.                            |
| `opacity`              | `number \| string` | `'1'`                  | Opacity of the visible bar, from 0 to 1.                                                                                                                                                          |
| `position`             | `string`           | `'top'`                | `'top'` or `'bottom'` of the screen.                                                                                                                                                              |
| `closeOnClick`         | `boolean`          | `false`                | Hide the bar when it is clicked, or with the [keyboard](#accessibility).                                                                                                                          |
| `closeButton`          | `boolean`          | `false`                | Add a close button.                                                                                                                                                                               |
| `closeButtonLabel`     | `string`           | `'Close'`              | Name of the close button for screen readers. Translate it if your page is not in English.                                                                                                         |
| `respectReducedMotion` | `boolean`          | `false`                | Skip the animation for people whose system asks for [reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion). `onShow` and `onHide` then run immediately. |

## Callbacks

Pass these along with the options. Inside them, `this` is the bar, unless you use
an arrow function.

| Callback       | Called when                                                                             |
| -------------- | --------------------------------------------------------------------------------------- |
| `onShow(args)` | The show animation has finished. `args` is whatever was passed to `show()`.             |
| `onHide()`     | The hide animation has finished, whether it was started by you, a click, or `autohide`. |

Calling `hide()` while the bar is still being shown reverses it straight away, so
`onShow` is not called. The same goes for `show()` and `onHide`.

```js
const bar = $.peekABar({
  onShow() {
    console.log('Now showing:', this.bar.text());
  },
  onHide() {
    this.destroy();
  },
});
```

## Methods

| Method             | Description                                                                                                                            |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `bar.show([args])` | Shows the bar. `args.html` or `args.text` replaces its content, and stays in place for later calls. Restarts the `autohide` countdown. |
| `bar.hide()`       | Hides the bar and cancels the `autohide` countdown.                                                                                    |
| `bar.destroy()`    | Removes the bar from the page and cancels its animation and countdown without calling `onShow` or `onHide`.                            |

The methods can be used directly as event handlers:

```js
$('#dismiss').on('click', bar.hide);
```

`bar.bar` is the bar's element as a jQuery object, and `bar.settings` holds its
resolved options.

## Page-wide defaults

Change `$.peekABar.defaults` to configure every bar created afterwards:

```js
$.peekABar.defaults.position = 'bottom';
$.peekABar.defaults.animation.type = 'fade';
```

## TypeScript

Types are included. They build on the types for jQuery, so install those too:

```bash
npm install --save-dev @types/jquery
```

Importing the plugin adds `$.peekABar()` to jQuery's types. The types of the
options and the bar are available by name:

```ts
import $ from 'jquery';
import peekABar from '@kunalnagarco/jquery-peek-a-bar';

const options: peekABar.Options = { text: 'Saved!', closeButton: true };
const bar: peekABar.Bar = $.peekABar(options);
```

The default import needs `esModuleInterop`, which most projects already have on.
If you load the plugin with a script tag, add this to one of your files instead:

```ts
/// <reference types="@kunalnagarco/jquery-peek-a-bar" />
```

## Accessibility

- The message has `role="status"`, which marks it as a polite live region for
  screen readers. Support for announcing a region as it appears varies, so do not
  make the bar the only place where critical information is shown.
- Prefer `closeButton` over `closeOnClick`: it is easier to discover and to use
  with a screen reader.
- With `closeOnClick`, the bar can be focused with <kbd>Tab</kbd> and closed with
  <kbd>Enter</kbd>, <kbd>Space</kbd> or <kbd>Escape</kbd>.
- Avoid `autohide` for long or important messages: some people need more time to
  read them. If you do use it, turn on `pauseOnHover`.
- Turn on `respectReducedMotion`, since animation can make some people unwell.
- If you change `backgroundColor`, check that the text still has enough contrast.

## Security

`html` is inserted into the page as is, in both the options and `show()`. Never
pass it user input, as that allows cross-site scripting. Use `text` instead:

```js
bar.show({ text: userInput });
```

## Compatibility

- **jQuery**: 1.12 to 4.x. The slim build does not work, because it leaves out
  animations.
- **Browsers**: all modern browsers. IE11 and below are not supported as of
  v5.0.0.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for how to set up the project, run the
tests and release. Please report bugs and ask questions in
[GitHub Issues](https://github.com/kunalnagarco/jquery.peekABar/issues).

## License

[MIT](./LICENSE)
