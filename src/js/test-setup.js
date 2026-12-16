import $ from 'jquery';

// The plugin registers itself on the global jQuery, exactly as it does when
// both are loaded with <script> tags.
globalThis.jQuery = $;
globalThis.$ = $;
