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

  /** Open bars that use `stack` or `pushContent`, in the order they were shown. */
  const openBars = [];

  /** The page's own padding, for each edge it is currently pushed from. */
  const pagePadding = {};

  /**
   * Every option is documented in src/types/index.d.ts, which is published too.
   *
   * @typedef {import('../types/index.js').Options} PeekABarOptions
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
    pushContent: false,
    stack: false,
    role: 'status',
    returnFocus: false,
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
      this._open = false;
      this._resizeObserver = null;
      this._previousFocus = null;

      // Bound so they can be passed around, e.g. $('button').on('click', bar.show)
      this.show = this.show.bind(this);
      this.hide = this.hide.bind(this);
      this.toggle = this.toggle.bind(this);
      this.isVisible = this.isVisible.bind(this);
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
      if (this.settings.stack || this.settings.pushContent) {
        // Follows the slide animation, new messages and text wrapping.
        this._resizeObserver = new ResizeObserver(updateLayout);
      }
      if (this.settings.returnFocus) {
        this._rememberFocus();
      }

      this._content.attr('role', this.settings.role);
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
        updateLayout();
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
        this._previousFocus = document.activeElement;
        this._joinLayout();
      }
      this._open = true;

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
      updateLayout();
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
        this._leaveLayout();
        onHide.call(this);
      };

      this._open = false;
      this._cancelAutohide();
      this._restoreFocus();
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
     * Hides the bar if it is open, and shows it otherwise.
     *
     * @param {{html?: string, text?: string}} [args] Passed on to `show()`.
     * @returns {void}
     * @since 5.4.0
     * @example
     * $('#details').on('click', bar.toggle);
     */
    toggle(args) {
      if (this.isVisible()) {
        this.hide();
      } else {
        this.show(args);
      }
    }

    /**
     * Whether the bar is open or opening. A bar that is closing does not count.
     *
     * @returns {boolean}
     * @since 5.4.0
     * @example
     * if (!bar.isVisible()) bar.show();
     */
    isVisible() {
      // The page may also have hidden the element itself.
      return this._open && this.bar.css('display') !== 'none';
    }

    /**
     * Removes the bar from the page, along with its event handlers, running
     * animation and autohide timer. No callbacks are called.
     *
     * @returns {void}
     */
    destroy() {
      this._open = false;
      this._cancelAutohide();
      this._restoreFocus();
      this.bar.stop(true).remove();
      this._leaveLayout();
    }

    _createElement() {
      const { padding, backgroundColor, opacity, cssClass, position } =
        this.settings;

      return $('<div></div>')
        .attr('id', `__peek_a_bar_${++instanceCount}`)
        .addClass('peek-a-bar')
        .addClass(cssClass)
        .css({ padding, backgroundColor, opacity })
        .css(getEdge(position), 0)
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

    _joinLayout() {
      if (this._resizeObserver) {
        this._leaveLayout();
        openBars.push(this);
        this._resizeObserver.observe(this.bar[0], { box: 'border-box' });
      }
    }

    _leaveLayout() {
      const index = openBars.indexOf(this);

      if (index !== -1) {
        openBars.splice(index, 1);
        this._resizeObserver.disconnect();
        updateLayout();
      }
    }

    _rememberFocus() {
      const [element] = this.bar;

      // Not through jQuery: older versions simulate focusin and may leave out
      // relatedTarget, which is the element that had focus until now.
      element.addEventListener('focusin', ({ relatedTarget }) => {
        if (relatedTarget && !element.contains(relatedTarget)) {
          this._previousFocus = relatedTarget;
        }
      });
    }

    _restoreFocus() {
      const target = this._previousFocus;
      this._previousFocus = null;

      if (
        this.settings.returnFocus &&
        target &&
        this.bar[0].contains(document.activeElement)
      ) {
        target.focus({ preventScroll: true });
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

  /** @returns {'top'|'bottom'} Anything unknown counts as the top. */
  function getEdge(position) {
    return position === 'bottom' ? 'bottom' : 'top';
  }

  /** Lines up the open bars, and makes room for them in the page. */
  function updateLayout() {
    for (const edge of ['top', 'bottom']) {
      let stacked = 0;
      let pushed = 0;

      for (const { bar, settings } of openBars) {
        const { height } = bar[0].getBoundingClientRect();

        // No height: the page has hidden the element itself.
        if (getEdge(settings.position) === edge && height > 0) {
          const offset = settings.stack ? stacked : 0;

          if (settings.stack) {
            bar.css(edge, `${offset}px`);
            stacked += height;
          }
          if (settings.pushContent) {
            pushed = Math.max(pushed, offset + height);
          }
        }
      }

      pushPage(edge, pushed);
    }
  }

  /**
   * Pads <html>, as <body> is more likely to have padding of its own. The CSS
   * variable is for fixed headers, which padding does not move.
   *
   * @param {'top'|'bottom'} edge
   * @param {number} size In pixels. 0 puts everything back.
   */
  function pushPage(edge, size) {
    const root = document.documentElement;
    const property = `padding-${edge}`;
    const variable = `--peek-a-bar-${edge}`;

    if (size > 0) {
      pagePadding[edge] = pagePadding[edge] || {
        inline: root.style.getPropertyValue(property),
        size:
          parseFloat(getComputedStyle(root).getPropertyValue(property)) || 0,
      };
      root.style.setProperty(property, `${pagePadding[edge].size + size}px`);
      root.style.setProperty(variable, `${size}px`);
    } else if (pagePadding[edge]) {
      root.style.setProperty(property, pagePadding[edge].inline);
      root.style.removeProperty(variable);
      delete pagePadding[edge];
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
