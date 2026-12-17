import { readFileSync } from 'node:fs';
import $ from 'jquery';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import './peekabar.js';

const DURATION = 100;
const DELAY = 1000;

const slide = { type: 'slide', duration: DURATION };
const fade = { type: 'fade', duration: DURATION };

/** Runs an in-flight animation to completion. */
const finishAnimation = () => vi.advanceTimersByTime(DURATION + 50);
const isVisible = (bar) => bar.bar.css('display') !== 'none';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  // Drain every animation and autohide timer. jQuery's animation loop is shared
  // between tests and would otherwise stay "running" on discarded fake timers.
  vi.runAllTimers();
  $('.peek-a-bar').remove();
  vi.useRealTimers();
});

describe('creating a bar', () => {
  it('adds a hidden bar to the body', () => {
    const bar = new $.peekABar();

    expect(bar.bar.parent().is('body')).toBe(true);
    expect(isVisible(bar)).toBe(false);
    expect(bar.bar.html()).toBe('Your Message Here');
  });

  it('works without `new` and leaves jQuery itself untouched', () => {
    const { show, hide } = $;

    const bar = $.peekABar({ html: 'a' });

    expect(bar).not.toBe($);
    expect(bar).toBeInstanceOf($.peekABar);
    expect($.show).toBe(show);
    expect($.hide).toBe(hide);
    expect($.bar).toBeUndefined();
  });

  it('keeps bars created without `new` independent', () => {
    const first = $.peekABar({ html: 'first' });
    const second = $.peekABar({ html: 'second' });

    expect(first).not.toBe(second);
    expect(first.bar.html()).toBe('first');
    expect(second.bar.html()).toBe('second');
    expect(first.bar.attr('id')).not.toBe(second.bar.attr('id'));
  });

  it('falls back to <html> when the body has not been parsed yet', () => {
    const body = document.body;
    body.remove();

    const bar = new $.peekABar();

    expect(bar.bar.parent().is('html')).toBe(true);
    bar.destroy();
    document.documentElement.append(body);
  });
});

describe('options', () => {
  it('applies the styling options', () => {
    const { bar } = new $.peekABar({
      html: '<b>Hi</b>',
      padding: '2em',
      backgroundColor: 'rgb(1, 2, 3)',
      opacity: 0.5,
      cssClass: 'one two',
    });

    expect(bar.html()).toBe('<b>Hi</b>');
    expect(bar[0].style.padding).toBe('2em');
    expect(bar[0].style.backgroundColor).toBe('rgb(1, 2, 3)');
    expect(bar[0].style.opacity).toBe('0.5');
    expect(bar.hasClass('peek-a-bar one two')).toBe(true);
  });

  it.each([
    ['top', '0px', ''],
    ['bottom', '', '0px'],
    ['sideways', '0px', ''],
  ])('positions the bar: %s', (position, top, bottom) => {
    const { bar } = new $.peekABar({ position });

    expect(bar[0].style.top).toBe(top);
    expect(bar[0].style.bottom).toBe(bottom);
  });

  it('merges a partial animation object with the defaults', () => {
    const bar = new $.peekABar({ animation: { type: 'fade' } });

    expect(bar.settings.animation).toEqual({ type: 'fade', duration: 'slow' });
  });

  it('reads page-wide defaults from $.peekABar.defaults', () => {
    const original = $.peekABar.defaults.html;
    $.peekABar.defaults.html = 'Site default';

    expect(new $.peekABar().bar.html()).toBe('Site default');
    expect(new $.peekABar({ html: 'Own' }).bar.html()).toBe('Own');

    $.peekABar.defaults.html = original;
  });

  it('has a type declaration for every option', () => {
    const types = readFileSync('src/types/index.d.ts', 'utf8');
    const [, options] = types.match(/interface Options \{([\s\S]*?)\n {2}\}/);
    const declared = [...options.matchAll(/^ {4}(\w+)\?[:(]/gm)];

    expect(declared.map(([, name]) => name).sort()).toEqual(
      Object.keys($.peekABar.defaults).sort(),
    );
  });

  it('does not modify the defaults or the options passed in', () => {
    const options = { animation: { type: 'fade' } };
    const bar = new $.peekABar(options);
    bar.settings.animation.duration = 1;

    expect(options).toEqual({ animation: { type: 'fade' } });
    expect($.peekABar.defaults.animation.duration).toBe('slow');
  });
});

describe.each([
  ['slide', slide],
  ['fade', fade],
])('show() and hide() with the %s animation', (_name, animation) => {
  it('calls onShow once the bar is fully shown', () => {
    const onShow = vi.fn();
    const bar = new $.peekABar({ animation, onShow });
    const args = { html: 'New' };

    bar.show(args);
    expect(isVisible(bar)).toBe(true);
    expect(onShow).not.toHaveBeenCalled();

    finishAnimation();
    expect(onShow).toHaveBeenCalledExactlyOnceWith(args);
    expect(onShow.mock.contexts[0]).toBe(bar);
    expect(bar.bar.html()).toBe('New');
  });

  it('calls onHide once the bar is fully hidden', () => {
    const onHide = vi.fn();
    const bar = new $.peekABar({ animation, onHide });
    bar.show();
    finishAnimation();

    bar.hide();
    expect(onHide).not.toHaveBeenCalled();

    finishAnimation();
    expect(isVisible(bar)).toBe(false);
    expect(onHide).toHaveBeenCalledOnce();
    expect(onHide.mock.contexts[0]).toBe(bar);
  });

  it('keeps the current message when show() gets no html', () => {
    const bar = new $.peekABar({ animation, html: 'Original' });

    bar.show({});

    expect(bar.bar.html()).toBe('Original');
  });

  it('ends up visible when show() interrupts hide()', () => {
    const bar = new $.peekABar({ animation, opacity: 0.8 });
    bar.show();
    finishAnimation();

    bar.hide();
    vi.advanceTimersByTime(DURATION / 2);
    bar.show();
    vi.advanceTimersByTime(DURATION * 5);

    expect(isVisible(bar)).toBe(true);
    expect(Number(bar.bar.css('opacity'))).toBeCloseTo(0.8);
  });

  it('ends up hidden when hide() interrupts show()', () => {
    const bar = new $.peekABar({ animation });

    bar.show();
    vi.advanceTimersByTime(DURATION / 2);
    bar.hide();
    finishAnimation();

    expect(isVisible(bar)).toBe(false);
  });

  it('does not keep a fixed height after an interruption', () => {
    const bar = new $.peekABar({ animation });

    bar.show();
    vi.advanceTimersByTime(DURATION / 2);
    bar.hide();
    finishAnimation();
    expect(bar.bar[0].style.height).toBe('');

    bar.show();
    vi.advanceTimersByTime(DURATION / 2);
    bar.hide();
    vi.advanceTimersByTime(DURATION / 4);
    bar.show();
    finishAnimation();
    expect(bar.bar[0].style.height).toBe('');
  });

  it('can be shown again after hiding', () => {
    const bar = new $.peekABar({ animation, opacity: 0.8 });
    bar.show();
    finishAnimation();
    bar.hide();
    finishAnimation();

    bar.show();
    finishAnimation();

    expect(isVisible(bar)).toBe(true);
    expect(Number(bar.bar.css('opacity'))).toBeCloseTo(0.8);
  });
});

describe('animation option', () => {
  it('falls back to slide for an unknown type', () => {
    const bar = new $.peekABar({
      animation: { type: 'spin', duration: DURATION },
    });

    bar.show();
    finishAnimation();
    expect(isVisible(bar)).toBe(true);

    bar.hide();
    finishAnimation();
    expect(isVisible(bar)).toBe(false);
  });

  it('treats a numeric string duration as milliseconds', () => {
    const onShow = vi.fn();
    const bar = new $.peekABar({
      animation: { type: 'slide', duration: '2000' },
      onShow,
    });

    bar.show();
    vi.advanceTimersByTime(1900);
    expect(onShow).not.toHaveBeenCalled();

    vi.advanceTimersByTime(200);
    expect(onShow).toHaveBeenCalledOnce();
  });

  it('supports named jQuery speeds and a zero duration', () => {
    const onShow = vi.fn();

    new $.peekABar({ animation: { duration: 'fast' }, onShow }).show(); // 200ms
    vi.advanceTimersByTime(150);
    expect(onShow).not.toHaveBeenCalled();
    vi.advanceTimersByTime(100);
    expect(onShow).toHaveBeenCalledTimes(1);

    new $.peekABar({ animation: { duration: '0' }, onShow }).show();
    vi.advanceTimersByTime(20);
    expect(onShow).toHaveBeenCalledTimes(2);
  });
});

describe('autohide', () => {
  const options = { autohide: true, delay: DELAY, animation: slide };

  it('hides the bar after the delay', () => {
    const bar = new $.peekABar(options);
    bar.show();

    vi.advanceTimersByTime(DELAY - 10);
    expect(isVisible(bar)).toBe(true);

    vi.advanceTimersByTime(10);
    finishAnimation();
    expect(isVisible(bar)).toBe(false);
  });

  it('restarts the countdown on every show()', () => {
    const bar = new $.peekABar(options);
    bar.show();
    vi.advanceTimersByTime(DELAY - 100);

    bar.show();
    vi.advanceTimersByTime(DELAY - 100);

    expect(isVisible(bar)).toBe(true);
  });

  it('does not hide a second time after a manual hide()', () => {
    const onHide = vi.fn();
    const bar = new $.peekABar({ ...options, onHide });
    bar.show();
    finishAnimation();

    bar.hide();
    vi.advanceTimersByTime(DELAY * 2);

    expect(onHide).toHaveBeenCalledOnce();
  });
});

describe('pauseOnHover', () => {
  const options = {
    autohide: true,
    pauseOnHover: true,
    delay: DELAY,
    animation: slide,
  };
  const shownBar = (extra) => {
    const bar = new $.peekABar({ ...options, ...extra });
    bar.show();
    finishAnimation();
    return bar;
  };

  it.each([
    ['pointer', 'mouseenter', 'mouseleave'],
    ['focus', 'focusin', 'focusout'],
  ])(
    'waits for the %s to leave, then the full delay',
    (_name, enter, leave) => {
      const bar = shownBar();

      bar.bar.trigger(enter);
      vi.advanceTimersByTime(DELAY * 3);
      expect(isVisible(bar)).toBe(true);

      bar.bar.trigger(leave);
      vi.advanceTimersByTime(DELAY - 10);
      expect(isVisible(bar)).toBe(true);

      vi.advanceTimersByTime(10);
      finishAnimation();
      expect(isVisible(bar)).toBe(false);
    },
  );

  it('keeps waiting while the bar still has focus', () => {
    const bar = shownBar();

    bar.bar.trigger('mouseenter').trigger('focusin').trigger('mouseleave');
    vi.advanceTimersByTime(DELAY * 3);

    expect(isVisible(bar)).toBe(true);
  });

  it('does not schedule another hide when the pointer leaves a closing bar', () => {
    const onHide = vi.fn();
    const bar = shownBar({ onHide });

    bar.bar.trigger('mouseenter');
    bar.hide();
    bar.bar.trigger('mouseleave');
    vi.advanceTimersByTime(DELAY * 3);

    expect(onHide).toHaveBeenCalledOnce();
  });

  it('hides again if the browser never reported the pointer leaving', () => {
    const bar = shownBar();
    bar.bar.trigger('mouseenter');
    bar.hide();
    finishAnimation();

    bar.show();
    vi.advanceTimersByTime(DELAY);
    finishAnimation();

    expect(isVisible(bar)).toBe(false);
  });

  it('is off by default', () => {
    const bar = shownBar({ pauseOnHover: $.peekABar.defaults.pauseOnHover });

    bar.bar.trigger('mouseenter');
    vi.advanceTimersByTime(DELAY);
    finishAnimation();

    expect(isVisible(bar)).toBe(false);
  });
});

describe('text', () => {
  const unsafe = '<img src=x onerror=alert(1)>';

  it('is shown literally and wins over html', () => {
    const { bar } = new $.peekABar({ text: unsafe, html: '<b>No</b>' });

    expect(bar.text()).toBe(unsafe);
    expect(bar.children()).toHaveLength(0);
  });

  it('can be passed to show(), and replaced by html later', () => {
    const bar = new $.peekABar({ animation: slide });

    bar.show({ text: unsafe });
    expect(bar.bar.text()).toBe(unsafe);

    bar.show({ html: '<b>Bold</b>' });
    expect(bar.bar.html()).toBe('<b>Bold</b>');

    bar.show({ text: '' });
    expect(bar.bar.html()).toBe('');
  });
});

describe('closeButton', () => {
  it('hides the bar and has an accessible name', () => {
    const onHide = vi.fn();
    const bar = new $.peekABar({
      closeButton: true,
      closeButtonLabel: 'Sluiten',
      closeOnClick: true,
      animation: slide,
      onHide,
    });
    bar.show();
    finishAnimation();
    const button = bar.bar.find('button');
    expect(button.attr('aria-label')).toBe('Sluiten');

    button.trigger('click');
    finishAnimation();

    expect(isVisible(bar)).toBe(false);
    expect(onHide).toHaveBeenCalledOnce();
  });

  it('survives a new message and stays out of the announced text', () => {
    const bar = new $.peekABar({ closeButton: true, text: 'First' });

    bar.show({ html: '<b>Second</b>' });

    expect(bar.bar.find('button')).toHaveLength(1);
    expect(bar.bar.text()).toBe('Second');
    expect(bar.bar.find('[role=status]').html()).toBe('<b>Second</b>');
    expect(bar.bar.attr('role')).toBeUndefined();
  });

  it('is off by default', () => {
    expect(new $.peekABar().bar.children()).toHaveLength(0);
  });
});

describe('respectReducedMotion', () => {
  afterEach(() => {
    delete window.matchMedia;
  });

  it.each([
    ['slide', slide],
    ['fade', fade],
  ])('shows and hides instantly: %s', (_name, animation) => {
    window.matchMedia = vi.fn(() => ({ matches: true }));
    const onShow = vi.fn();
    const onHide = vi.fn();
    const bar = new $.peekABar({
      respectReducedMotion: true,
      animation,
      onShow,
      onHide,
    });

    bar.show();
    expect(isVisible(bar)).toBe(true);
    expect(onShow).toHaveBeenCalledOnce();

    bar.hide();
    expect(isVisible(bar)).toBe(false);
    expect(onHide).toHaveBeenCalledOnce();
  });

  it('keeps the animation for everyone else', () => {
    window.matchMedia = vi.fn(() => ({ matches: false }));
    const onShow = vi.fn();

    new $.peekABar({
      respectReducedMotion: true,
      animation: slide,
      onShow,
    }).show();

    expect(onShow).not.toHaveBeenCalled();
  });

  it('is off by default', () => {
    window.matchMedia = vi.fn(() => ({ matches: true }));
    const onShow = vi.fn();

    new $.peekABar({ animation: slide, onShow }).show();

    expect(onShow).not.toHaveBeenCalled();
  });

  it('leaves no countdown behind when onShow destroys the bar', () => {
    window.matchMedia = vi.fn(() => ({ matches: true }));
    const onHide = vi.fn();
    const bar = new $.peekABar({
      respectReducedMotion: true,
      autohide: true,
      onShow() {
        this.destroy();
      },
      onHide,
    });

    bar.show();
    vi.runAllTimers();

    expect(onHide).not.toHaveBeenCalled();
  });
});

describe('closeOnClick', () => {
  const options = { closeOnClick: true, animation: slide };
  const press = (target, key) => {
    const event = $.Event('keydown', { key });
    $(target).trigger(event);
    return event;
  };

  it('closes on click', () => {
    const bar = new $.peekABar(options);
    bar.show();
    finishAnimation();

    bar.bar.trigger('click');
    finishAnimation();

    expect(isVisible(bar)).toBe(false);
  });

  it.each(['Enter', ' ', 'Escape'])('closes with the keyboard: "%s"', (key) => {
    const bar = new $.peekABar(options);
    bar.show();
    finishAnimation();

    expect(bar.bar.attr('tabindex')).toBe('0');
    expect(press(bar.bar, key).isDefaultPrevented()).toBe(true);
    finishAnimation();

    expect(isVisible(bar)).toBe(false);
  });

  it('ignores other keys, and keys meant for controls inside the bar', () => {
    const bar = new $.peekABar({ ...options, html: '<a href="#x">Link</a>' });
    bar.show();
    finishAnimation();

    press(bar.bar, 'a');
    press(bar.bar.find('a'), 'Enter');
    finishAnimation();

    expect(isVisible(bar)).toBe(true);
  });

  it('is off by default', () => {
    const bar = new $.peekABar({ animation: slide });
    bar.show();
    finishAnimation();

    bar.bar.trigger('click');
    finishAnimation();

    expect(isVisible(bar)).toBe(true);
    expect(bar.bar.attr('tabindex')).toBeUndefined();
  });
});

describe('pushContent and stack', () => {
  const HEIGHT = 40;
  const root = document.documentElement;
  const instant = { animation: { duration: 0 } };
  let resize;

  // jsdom has no layout, so every visible bar is 40px high. The real thing is
  // covered in e2e/.
  beforeEach(() => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback) {
          resize = callback;
        }
        observe() {}
        disconnect() {}
      },
    );
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(
      function () {
        return { height: $(this).css('display') === 'none' ? 0 : HEIGHT };
      },
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    root.removeAttribute('style');
  });

  const open = (options) => {
    const bar = new $.peekABar({ ...instant, ...options });
    bar.show();
    vi.advanceTimersByTime(20);
    return bar;
  };
  const close = (bar) => {
    bar.hide();
    vi.advanceTimersByTime(20);
  };
  const variable = (edge) =>
    root.style.getPropertyValue(`--peek-a-bar-${edge}`);

  it.each(['top', 'bottom'])('pushes the page from the %s', (position) => {
    const bar = open({ pushContent: true, position });
    expect(root.style.getPropertyValue(`padding-${position}`)).toBe('40px');
    expect(variable(position)).toBe('40px');

    close(bar);
    expect(root.style).toHaveLength(0);
  });

  it('adds to the padding the page already has, and puts it back', () => {
    root.style.paddingTop = '10px';

    const bar = open({ pushContent: true });
    expect(root.style.paddingTop).toBe('50px');
    expect(variable('top')).toBe('40px');

    close(bar);
    expect(root.style.paddingTop).toBe('10px');
  });

  it('has made room by the time onShow and onHide run', () => {
    const sizes = [];
    const record = () => sizes.push(variable('top'));

    close(open({ pushContent: true, onShow: record, onHide: record }));

    expect(sizes).toEqual(['40px', '']);
  });

  it('puts the page back when the bar is destroyed or hidden by the page', () => {
    open({ pushContent: true }).destroy();
    expect(root.style).toHaveLength(0);

    const bar = open({ pushContent: true });
    bar.bar.hide();
    resize();
    expect(root.style).toHaveLength(0);
    bar.destroy();
  });

  it('stacks bars per edge in the order they were shown', () => {
    const first = open({ stack: true });
    const second = open({ stack: true });
    const other = open({ stack: true, position: 'bottom' });
    expect(first.bar[0].style.top).toBe('0px');
    expect(second.bar[0].style.top).toBe('40px');
    expect(other.bar[0].style.bottom).toBe('0px');

    close(first);
    expect(second.bar[0].style.top).toBe('0px');

    first.show();
    vi.advanceTimersByTime(20);
    expect(first.bar[0].style.top).toBe('40px');
    [first, second, other].forEach((bar) => bar.destroy());
  });

  it('ignores bars the page has hidden, and lines them up again later', () => {
    const first = open({ stack: true });
    const second = open({ stack: true, pushContent: true });

    second.bar.hide();
    resize();
    expect(root.style).toHaveLength(0);

    first.bar.hide();
    [second, first].forEach((bar) => bar.show());
    vi.advanceTimersByTime(20);
    expect(second.bar[0].style.top).toBe('0px');
    expect(first.bar[0].style.top).toBe('40px');
    expect(variable('top')).toBe('40px');
    [first, second].forEach((bar) => bar.destroy());
    expect(root.style).toHaveLength(0);
  });

  it('pushes the page past the whole stack', () => {
    const bars = [
      open({ stack: true }),
      open({ stack: true, pushContent: true }),
      open({ pushContent: true }),
    ];

    expect(variable('top')).toBe('80px');
    expect(bars[2].bar[0].style.top).toBe('0px');
    bars.forEach((bar) => bar.destroy());
  });

  it('is off by default', () => {
    const bars = [open(), open()];

    expect(root.style).toHaveLength(0);
    expect(bars[1].bar[0].style.top).toBe('0px');
  });
});

describe('returnFocus', () => {
  const options = { closeButton: true, animation: slide };
  let opener, field;

  beforeEach(() => {
    [opener, field] = $('<button>Open</button><input>')
      .appendTo(document.body)
      .get();
  });

  afterEach(() => {
    $([opener, field]).remove();
  });

  const closeWithButton = (bar) => {
    const [button] = bar.bar.find('button');
    button.focus();
    button.click();
  };

  it('goes back to the element that had focus before the bar', () => {
    const bar = new $.peekABar({ ...options, returnFocus: true });
    opener.focus();
    bar.show();
    field.focus();

    closeWithButton(bar);

    expect(document.activeElement).toBe(field);
  });

  it('falls back to what had focus when the bar was shown', () => {
    const bar = new $.peekABar({ ...options, returnFocus: true });
    opener.focus();
    bar.show();
    opener.blur(); // the browser reports no previous element

    closeWithButton(bar);

    expect(document.activeElement).toBe(opener);
  });

  it('also works when the bar is destroyed', () => {
    const bar = new $.peekABar({ ...options, returnFocus: true });
    opener.focus();
    bar.show();
    bar.bar.find('button')[0].focus();

    bar.destroy();

    expect(document.activeElement).toBe(opener);
  });

  it('leaves focus alone when it is not in the bar', () => {
    const bar = new $.peekABar({ ...options, returnFocus: true });
    opener.focus();
    bar.show();
    field.focus();

    bar.hide();

    expect(document.activeElement).toBe(field);
  });

  it('is off by default', () => {
    const bar = new $.peekABar(options);
    opener.focus();
    bar.show();

    closeWithButton(bar);

    expect(document.activeElement).not.toBe(opener);
  });
});

describe('toggle() and isVisible()', () => {
  it('opens and closes the bar, also halfway through an animation', () => {
    const bar = new $.peekABar({ animation: slide });
    expect(bar.isVisible()).toBe(false);

    bar.toggle({ text: 'Hi' });
    expect(bar.isVisible()).toBe(true);
    expect(bar.bar.text()).toBe('Hi');

    vi.advanceTimersByTime(DURATION / 2);
    bar.toggle();
    expect(bar.isVisible()).toBe(false);

    vi.advanceTimersByTime(DURATION / 4);
    bar.toggle();
    finishAnimation();
    expect(bar.isVisible()).toBe(true);
    expect(isVisible(bar)).toBe(true);
  });

  it('notices when the page hid or removed the bar', () => {
    const bar = new $.peekABar({ animation: slide });
    bar.show();
    finishAnimation();

    bar.bar.hide();
    expect(bar.isVisible()).toBe(false);

    bar.toggle();
    expect(bar.isVisible()).toBe(true);
    bar.destroy();
    expect(bar.isVisible()).toBe(false);
  });

  it('can be used as an event handler', () => {
    const bar = new $.peekABar({ animation: slide });
    const button = $('<button>').on('click', bar.toggle);

    button.trigger('click');
    expect(bar.isVisible()).toBe(true);
    button.trigger('click');
    expect(bar.isVisible()).toBe(false);
  });
});

describe('destroy()', () => {
  it('removes the bar and cancels the animation and autohide timer', () => {
    const onShow = vi.fn();
    const onHide = vi.fn();
    const bar = new $.peekABar({
      animation: slide,
      autohide: true,
      delay: DELAY,
      onShow,
      onHide,
    });
    bar.show();

    bar.destroy();
    vi.advanceTimersByTime(DELAY * 2);

    expect($('.peek-a-bar')).toHaveLength(0);
    expect(onShow).not.toHaveBeenCalled();
    expect(onHide).not.toHaveBeenCalled();
  });

  it('is safe to call twice', () => {
    const bar = new $.peekABar();
    bar.destroy();

    expect(() => bar.destroy()).not.toThrow();
  });
});

it('exposes methods that can be passed directly as event handlers', () => {
  const bar = new $.peekABar({ animation: slide });
  const button = $('<button>').on('click', bar.show);

  button.trigger('click');

  expect(isVisible(bar)).toBe(true);
});

it('announces the message politely to screen readers', () => {
  expect(new $.peekABar().bar.attr('role')).toBe('status');
});

it('announces urgent messages with role: alert', () => {
  const { bar } = new $.peekABar({ role: 'alert', closeButton: true });

  expect(bar.find('[role=alert]').text()).toBe('Your Message Here');
});
