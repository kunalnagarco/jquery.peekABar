/// <reference types="jquery" />

/**
 * Creates a notification bar. The bar stays hidden until `show()` is called.
 * Works with or without `new`.
 *
 * @example
 * const bar = $.peekABar({ text: 'Saved!', autohide: true });
 * bar.show();
 */
declare const peekABar: peekABar.Factory;

declare namespace peekABar {
  interface Animation {
    /** @default 'slide' */
    type?: 'slide' | 'fade';
    /**
     * Milliseconds, or a jQuery speed such as `'slow'`.
     * @default 'slow'
     */
    duration?: JQuery.Duration;
  }

  /** New content for the bar. `text` wins when both are set. */
  interface Message {
    /** Inserted as raw HTML: use `text` for anything a user typed. */
    html?: string;
    /** Shown literally, so it is safe for user input. Since 5.2.0. */
    text?: string | null;
  }

  interface Options {
    /**
     * Bar content, inserted as raw HTML: use `text` for anything a user typed.
     * @default 'Your Message Here'
     */
    html?: string;
    /**
     * Bar content as plain text. Wins over `html`. Since 5.2.0.
     * @default null
     */
    text?: string | null;
    /**
     * Hide the bar automatically after `delay`.
     * @default false
     */
    autohide?: boolean;
    /**
     * Milliseconds between `show()` and the automatic hide, including the time
     * the show animation takes.
     * @default 3000
     */
    delay?: number;
    /**
     * Hold off the automatic hide while the pointer or keyboard focus is in the
     * bar. The full delay starts again afterwards. Since 5.2.0.
     * @default false
     */
    pauseOnHover?: boolean;
    /**
     * Any CSS `padding` value.
     * @default '1em'
     */
    padding?: string;
    /**
     * Any CSS `background-color` value.
     * @default 'rgb(195, 195, 195)'
     */
    backgroundColor?: string;
    /** How the bar appears and disappears. */
    animation?: Animation;
    /**
     * Extra class name, or several separated by spaces.
     * @default null
     */
    cssClass?: string | null;
    /**
     * Opacity of the visible bar, from 0 to 1.
     * @default '1'
     */
    opacity?: number | string;
    /**
     * Edge of the screen to attach the bar to.
     * @default 'top'
     */
    position?: 'top' | 'bottom';
    /**
     * Hide the bar when it is clicked, or when Enter, Space or Escape is pressed
     * while it has focus.
     * @default false
     */
    closeOnClick?: boolean;
    /**
     * Add a close button. Since 5.2.0.
     * @default false
     */
    closeButton?: boolean;
    /**
     * Name of the close button for screen readers. Since 5.2.0.
     * @default 'Close'
     */
    closeButtonLabel?: string;
    /**
     * Skip the animation for people who prefer reduced motion. Since 5.2.0.
     * @default false
     */
    respectReducedMotion?: boolean;
    /**
     * Move the page out of the way while the bar is open, instead of covering it.
     * Headers with a fixed position need `top: var(--peek-a-bar-top, 0px)`. Since
     * 5.4.0.
     * @default false
     */
    pushContent?: boolean;
    /**
     * Line the bar up with other open bars that have `stack` on and the same
     * `position`, instead of covering them. Since 5.4.0.
     * @default false
     */
    stack?: boolean;
    /**
     * How screen readers announce the message: `'status'` waits for a pause,
     * `'alert'` interrupts. Since 5.4.0.
     * @default 'status'
     */
    role?: 'status' | 'alert';
    /**
     * When the bar closes while it has keyboard focus, move focus back to where
     * it was before. Since 5.4.0.
     * @default false
     */
    returnFocus?: boolean;
    /** Called when the show animation completes, with the `show()` argument. */
    onShow?(this: Bar, message?: Message): void;
    /** Called when the hide animation completes. */
    onHide?(this: Bar): void;
  }

  /** Options with every default filled in. */
  type Settings = Required<Omit<Options, 'animation'>> & {
    animation: Required<Animation>;
  };

  /** A single notification bar. */
  interface Bar {
    /** The bar's element. */
    readonly bar: JQuery;
    /** The options in use. */
    readonly settings: Settings;
    /**
     * Shows the bar, interrupting a hide animation in progress. Can be passed
     * directly as an event handler.
     */
    show(this: void, message?: Message | JQuery.TriggeredEvent | Event): void;
    /**
     * Hides the bar and cancels a pending autohide. Can be passed directly as an
     * event handler.
     */
    hide(this: void): void;
    /**
     * Hides the bar if it is open, and shows it otherwise. Can be passed directly
     * as an event handler. Since 5.4.0.
     */
    toggle(this: void, message?: Message | JQuery.TriggeredEvent | Event): void;
    /**
     * Whether the bar is open or opening. A bar that is closing does not count.
     * Since 5.4.0.
     */
    isVisible(this: void): boolean;
    /** Removes the bar from the page without calling `onShow` or `onHide`. */
    destroy(this: void): void;
  }

  interface Factory {
    (options?: Options): Bar;
    new (options?: Options): Bar;
    readonly prototype: Bar;
    /** Defaults for every bar created afterwards. Since 5.1.0. */
    defaults: Settings;
  }
}

declare global {
  interface JQueryStatic {
    peekABar: peekABar.Factory;
  }
}

export = peekABar;
