/*!
 * jQuery peekABar
 * https://kunalnagarco.github.io/jquery.peekABar
 *
 * Copyright (c) 2019-2026 Kunal Nagar
 * Released under the MIT License
 * https://opensource.org/licenses/MIT
 */
(function (factory) {
  /* v8 ignore start -- module wrapper; covered against dist/ in e2e/ */
  if (typeof define === 'function' && define.amd) {
    define(['jquery'], factory);
  } else if (typeof module === 'object' && module.exports) {
    // Prefer an existing global: before 5.1 that was the only jQuery this
    // plugin could attach to, so bundled pages may rely on it.
    module.exports = factory(
      typeof jQuery === 'undefined' ? require('jquery') : jQuery,
    );
  } else {
    factory(jQuery);
  }
  /* v8 ignore stop */
})(function ($) {
  'use strict';

  let instanceCount = 0;

  /**
   * @typedef {object} PeekABarOptions
   * @property {string} [html] Bar content. Inserted as raw HTML: never pass
   *   unsanitized user input.
   * @property {boolean} [autohide] Hide the bar automatically.
   * @property {number} [delay] Milliseconds between `show()` and the automatic
   *   hide. Includes the time the show animation takes.
   * @property {string} [padding] Any CSS `padding` value.
   * @property {string} [backgroundColor] Any CSS `background-color` value.
   * @property {{type?: 'slide'|'fade', duration?: number|string}} [animation]
   *   Duration is in milliseconds, or a jQuery speed such as `'slow'`.
   * @property {string|null} [cssClass] Extra class name(s) for the bar.
   * @property {number|string} [opacity] Opacity of the visible bar, 0 to 1.
   * @property {'top'|'bottom'} [position] Edge of the viewport to attach to.
   * @property {boolean} [closeOnClick] Hide the bar when it is clicked, or when
   *   Enter, Space or Escape is pressed while it has focus.
   * @property {(this: PeekABar, args?: {html?: string}) => void} [onShow]
   *   Called when the show animation completes, with the `show()` argument.
   * @property {(this: PeekABar) => void} [onHide] Called when the hide
   *   animation completes.
   */

  /** @type {PeekABarOptions} */
  const defaults = {
    html: 'Your Message Here',
    delay: 3000,
    autohide: false,
    padding: '1em',
    backgroundColor: 'rgb(195, 195, 195)',
    animation: {
      type: 'slide',
      duration: 'slow',
    },
    cssClass: null,
    opacity: '1',
    position: 'top',
    closeOnClick: false,
    onShow() {},
    onHide() {},
  };

  /** A single notification bar. Created through `$.peekABar()`. */
  class PeekABar {
    /** @param {PeekABarOptions} [options] */
    constructor(options) {
      this.settings = $.extend(true, {}, $.peekABar.defaults, options);
      this._autohideTimer = null;

      // Bound so they can be passed around, e.g. $('button').on('click', bar.show)
      this.show = this.show.bind(this);
      this.hide = this.hide.bind(this);
      this.destroy = this.destroy.bind(this);

      /** The bar's element, as a jQuery object. */
      this.bar = this._createElement();

      if (this.settings.closeOnClick) {
        this._enableCloseOnClick();
      }
    }

    /**
     * Shows the bar, interrupting a hide animation in progress.
     *
     * @param {{html?: string}} [args] `html` replaces the bar's content.
     * @returns {void}
     * @example
     * bar.show({ html: 'Saved!' });
     */
    show(args) {
      const { animation, opacity, autohide, delay, onShow } = this.settings;
      const duration = toDuration(animation.duration);
      const done = () => onShow.call(this, args);

      clearTimeout(this._autohideTimer);
      this.bar.stop(true);

      if (args && args.html) {
        this.bar.html(args.html);
      }

      if (animation.type === 'fade') {
        if (this.bar.css('display') === 'none') {
          this.bar.css('opacity', 0).show();
        }
        this.bar.animate({ opacity }, duration, done);
      } else {
        this.bar.slideDown(duration, done);
      }

      if (autohide) {
        this._autohideTimer = setTimeout(this.hide, delay);
      }
    }

    /**
     * Hides the bar, interrupting a show animation in progress and cancelling a
     * pending autohide.
     *
     * @returns {void}
     */
    hide() {
      const { animation, onHide } = this.settings;
      const duration = toDuration(animation.duration);
      const done = () => onHide.call(this);

      clearTimeout(this._autohideTimer);
      this.bar.stop(true);

      if (animation.type === 'fade') {
        this.bar.animate({ opacity: 0 }, duration, () => {
          this.bar.hide();
          done();
        });
      } else {
        this.bar.slideUp(duration, done);
      }
    }

    /**
     * Removes the bar from the page, along with its event handlers, running
     * animation and autohide timer. No callbacks are called.
     *
     * @returns {void}
     */
    destroy() {
      clearTimeout(this._autohideTimer);
      this.bar.stop(true).remove();
    }

    _createElement() {
      const { html, padding, backgroundColor, opacity, cssClass, position } =
        this.settings;

      return $('<div></div>')
        .attr({ id: `__peek_a_bar_${++instanceCount}`, role: 'status' })
        .addClass('peek-a-bar')
        .addClass(cssClass)
        .css({ padding, backgroundColor, opacity })
        .css(position === 'bottom' ? 'bottom' : 'top', 0)
        .html(html)
        .hide()
        .appendTo(document.body || document.documentElement);
    }

    _enableCloseOnClick() {
      this.bar
        .css('cursor', 'pointer')
        .attr('tabindex', 0)
        .on('click.peekABar', () => this.hide())
        .on('keydown.peekABar', (event) => {
          const isCloseKey = ['Enter', ' ', 'Escape'].includes(event.key);

          // Leave keys alone when they are meant for a link or button inside.
          if (isCloseKey && event.target === event.currentTarget) {
            event.preventDefault();
            this.hide();
          }
        });
    }
  }

  /**
   * jQuery silently replaces a string such as '2000' with its default speed, so
   * turn numeric strings into numbers and leave names like 'slow' alone.
   *
   * @param {number|string} duration
   * @returns {number|string}
   */
  function toDuration(duration) {
    const ms = Number(duration);
    return Number.isNaN(ms) ? duration : ms;
  }

  /**
   * Creates a notification bar. The bar stays hidden until `show()` is called.
   * Works with or without `new`.
   *
   * @param {PeekABarOptions} [options]
   * @returns {PeekABar}
   * @example
   * const bar = $.peekABar({ html: 'Saved!', autohide: true });
   * bar.show();
   */
  $.peekABar = function (options) {
    return new PeekABar(options);
  };

  // Keeps `bar instanceof $.peekABar` working.
  $.peekABar.prototype = PeekABar.prototype;

  /**
   * Defaults for every bar created afterwards. Change them to configure a whole
   * page at once.
   *
   * @type {PeekABarOptions}
   * @since 5.1.0
   */
  $.peekABar.defaults = defaults;

  return $.peekABar;
});
