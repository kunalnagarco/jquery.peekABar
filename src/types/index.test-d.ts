// Compiled by `yarn test:types`, never run. Every @ts-expect-error line must be
// a real error, otherwise the compiler reports it.
import $ from 'jquery';
import peekABar from '@kunalnagarco/jquery-peek-a-bar';

const options: peekABar.Options = {
  text: 'Hi',
  html: '<b>Hi</b>',
  autohide: true,
  delay: 1000,
  pauseOnHover: true,
  padding: '1em',
  backgroundColor: 'red',
  animation: { type: 'fade', duration: 'fast' },
  cssClass: 'custom',
  opacity: 0.5,
  position: 'bottom',
  closeOnClick: true,
  closeButton: true,
  closeButtonLabel: 'Close',
  respectReducedMotion: true,
  pushContent: true,
  stack: true,
  role: 'alert',
  returnFocus: true,
  onShow(message) {
    const shown: string | undefined = message?.html;
    this.bar.addClass(shown ?? 'shown');
  },
  onHide() {
    this.destroy();
  },
};

const bar: peekABar.Bar = $.peekABar(options);
const withNew: peekABar.Bar = new $.peekABar();
const imported: peekABar.Bar = peekABar({ animation: { type: 'slide' } });

bar.show();
bar.show({ html: '<b>Hi</b>' });
withNew.show({ text: 'Hi' });
imported.hide();
imported.toggle();
imported.toggle({ text: 'Hi' });
const open: boolean = imported.isVisible();
$.peekABar.defaults.stack = open;

// Methods work as event handlers.
$('button').on('click', bar.show).on('click', bar.hide).on('click', bar.toggle);
document.addEventListener('click', bar.show);

// Settings and defaults are always filled in.
const duration: JQuery.Duration = bar.settings.animation.duration;
$.peekABar.defaults.animation.duration = duration;
$.peekABar.defaults.position = 'bottom';

// @ts-expect-error -- unknown option
$.peekABar({ colour: 'red' });
// @ts-expect-error -- not a position
$.peekABar({ position: 'left' });
// @ts-expect-error -- not an animation
$.peekABar({ animation: { type: 'spin' } });
// @ts-expect-error -- not a supported role
$.peekABar({ role: 'dialog' });
// @ts-expect-error -- needs a message object
bar.show('Hi');
// @ts-expect-error -- unknown method
bar.open();
