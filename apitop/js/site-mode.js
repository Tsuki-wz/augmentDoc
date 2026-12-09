/**
 * Site mode detection for Tiny Buddy API docs.
 * Default mode is CN: api.augmentproxy.top references are kept as-is.
 * main.js reads window.CONFIG / window.IS_GLOBAL (see applySiteMode).
 */
(function () {
    'use strict';

    var mode = 'cn';
    try { mode = localStorage.getItem('tb-site-mode') || 'cn'; } catch (e) {}

    window.IS_GLOBAL = (mode === 'global');
    window.CONFIG = {
        domain: 'api.augmentproxy.top',      // general endpoint
        domainCdn: 'api.augmentproxy.com',   // CDN endpoint
        site: 'https://www.tinybuddykids.com/'
    };
})();
