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
