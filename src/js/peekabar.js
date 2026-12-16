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
   *   unsanitized user input, use `text` for that.
   * @property {string|null} [text] Bar content as plain text. Wins over `html`.
   *   Since 5.2.0.
   * @property {boolean} [autohide] Hide the bar automatically.
   * @property {number} [delay] Milliseconds between `show()` and the automatic
   *   hide. Includes the time the show animation takes.
   * @property {boolean} [pauseOnHover] Hold off the automatic hide while the
   *   pointer or keyboard focus is in the bar. The full delay starts again
   *   afterwards. Since 5.2.0.
   * @property {string} [padding] Any CSS `padding` value.
   * @property {string} [backgroundColor] Any CSS `background-color` value.
   * @property {{type?: 'slide'|'fade', duration?: number|string}} [animation]
   *   Duration is in milliseconds, or a jQuery speed such as `'slow'`.
   * @property {string|null} [cssClass] Extra class name(s) for the bar.
   * @property {number|string} [opacity] Opacity of the visible bar, 0 to 1.
   * @property {'top'|'bottom'} [position] Edge of the viewport to attach to.
   * @property {boolean} [closeOnClick] Hide the bar when it is clicked, or when
   *   Enter, Space or Escape is pressed while it has focus.
   * @property {boolean} [closeButton] Add a close button. Since 5.2.0.
   * @property {string} [closeButtonLabel] Name of the close button for screen
   *   readers. Since 5.2.0.
   * @property {boolean} [respectReducedMotion] Skip the animation for people who
   *   prefer reduced motion. Since 5.2.0.
   * @property {(this: PeekABar, args?: {html?: string, text?: string}) => void} [onShow]
   *   Called when the show animation completes, with the `show()` argument.
   * @property {(this: PeekABar) => void} [onHide] Called when the hide
   *   animation completes.
   */

  /** @type {PeekABarOptions} */
  const defaults = {
    html: 'Your Message Here',
    text: null,
    delay: 3000,
    autohide: false,
    pauseOnHover: false,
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
    closeButton: false,
    closeButtonLabel: 'Close',
    respectReducedMotion: false,
    onShow() {},
    onHide() {},
  };

  /** A single notification bar. Created through `$.peekABar()`. */
  class PeekABar {
    /** @param {PeekABarOptions} [options] */
    constructor(options) {
      this.settings = $.extend(true, {}, $.peekABar.defaults, options);
      this._autohideTimer = null;
      this._autohidePending = false;
      this._hovered = false;
      this._focused = false;
      this._interrupted = false;

      // Bound so they can be passed around, e.g. $('button').on('click', bar.show)
      this.show = this.show.bind(this);
      this.hide = this.hide.bind(this);
      this.destroy = this.destroy.bind(this);

      /** The bar's element, as a jQuery object. */
      this.bar = this._createElement();

      /** Holds the message: the bar itself, unless there is a close button. */
      this._content = this.bar;

      if (this.settings.closeButton) {
        this._addCloseButton();
      }
      if (this.settings.closeOnClick) {
        this._enableCloseOnClick();
      }
      if (this.settings.autohide && this.settings.pauseOnHover) {
        this._enablePauseOnHover();
      }

      this._content.attr('role', 'status');
      this._setMessage(this.settings);
    }

    /**
     * Shows the bar, interrupting a hide animation in progress.
     *
     * @param {{html?: string, text?: string}} [args] Replaces the bar's content,
     *   with HTML or plain text.
     * @returns {void}
     * @example
     * bar.show({ text: 'Saved!' });
     */
    show(args) {
      const { animation, opacity, autohide, onShow } = this.settings;
      const duration = this._getDuration();
      const done = () => {
        this._releaseHeight();
        onShow.call(this, args);
      };
      const isHidden = this.bar.css('display') === 'none';

      this._stopAnimation();

      if (args) {
        this._setMessage(args);
      }

      if (isHidden) {
        // Browsers may not report the pointer or focus leaving a hidden bar.
        this._hovered = false;
        this._focused = false;
      }

      // Before animating: without a duration, onShow runs right away and may
      // already hide or destroy the bar.
      this._autohidePending = autohide;
      this._restartAutohide();

      if (animation.type === 'fade') {
        if (isHidden) {
          this.bar.css('opacity', 0).show();
        }
        this.bar.animate({ opacity }, duration, done);
      } else {
        this.bar.slideDown(duration, done);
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
      const duration = this._getDuration();
      const done = () => {
        this._releaseHeight();
        onHide.call(this);
      };

      this._cancelAutohide();
      this._stopAnimation();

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
      this._cancelAutohide();
      this.bar.stop(true).remove();
    }

    _createElement() {
      const { padding, backgroundColor, opacity, cssClass, position } =
        this.settings;

      return $('<div></div>')
        .attr('id', `__peek_a_bar_${++instanceCount}`)
        .addClass('peek-a-bar')
        .addClass(cssClass)
        .css({ padding, backgroundColor, opacity })
        .css(position === 'bottom' ? 'bottom' : 'top', 0)
        .hide()
        .appendTo(document.body || document.documentElement);
    }

    _stopAnimation() {
      this._interrupted = this._interrupted || this.bar.is(':animated');
      this.bar.stop(true);
    }

    /**
     * After an interrupted slide, jQuery leaves the bar with a fixed height, which
     * would cut off a longer message.
     */
    _releaseHeight() {
      if (this._interrupted) {
        this.bar.css('height', '');
        this._interrupted = false;
      }
    }

    _getDuration() {
      const { animation, respectReducedMotion } = this.settings;

      if (
        respectReducedMotion &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return 0;
      }

      return toDuration(animation.duration);
    }

    _setMessage({ html, text }) {
      if (text !== undefined && text !== null) {
        this._content.text(text);
      } else if (html) {
        this._content.html(html);
      }
    }

    _addCloseButton() {
      this._content = $('<div class="peek-a-bar-content"></div>');

      // The stylesheet draws the icon, which keeps it out of bar.text().
      const button = $('<button type="button" class="peek-a-bar-close">')
        .attr('aria-label', this.settings.closeButtonLabel)
        .on('click.peekABar', () => this.hide());

      this.bar.append(this._content, button);
    }

    _enablePauseOnHover() {
      const update = (state) => {
        Object.assign(this, state);
        this._restartAutohide();
      };

      this.bar
        .on('mouseenter.peekABar', () => update({ _hovered: true }))
        .on('mouseleave.peekABar', () => update({ _hovered: false }))
        .on('focusin.peekABar', () => update({ _focused: true }))
        .on('focusout.peekABar', () => update({ _focused: false }));
    }

    /** Starts the countdown from the top, unless something is holding it off. */
    _restartAutohide() {
      clearTimeout(this._autohideTimer);

      if (this._autohidePending && !this._hovered && !this._focused) {
        this._autohideTimer = setTimeout(this.hide, this.settings.delay);
      }
    }

    _cancelAutohide() {
      this._autohidePending = false;
      clearTimeout(this._autohideTimer);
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
