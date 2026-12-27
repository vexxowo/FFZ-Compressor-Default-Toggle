// ==UserScript==
// @name         FFZ Compressor Default Toggle
// @namespace    https://github.com/vexxowo
// @version      1.0.0
// @description  Top-nav button that toggles FrankerFaceZ's "Enable the compressor by default"
// @author       vexxowo
// @icon         https://www.google.com/s2/favicons?sz=64&domain=frankerfacez.com
// @match        https://www.twitch.tv/*
// @grant        unsafeWindow
// @run-at       document-idle
// @license      MIT
// @updateURL    https://raw.githubusercontent.com/vexxowo/FFZ-Compressor-Default-Toggle/refs/heads/main/ffz-compressor-toggle.user.js
// @downloadURL  https://raw.githubusercontent.com/vexxowo/FFZ-Compressor-Default-Toggle/refs/heads/main/ffz-compressor-toggle.user.js
// ==/UserScript==

(() => {
    'use strict';

    const KEY = 'player.compressor.default';
    const ID = 'ffz-comp-default-toggle';

    function getSettings() {
        try {
            const settings = unsafeWindow.FrankerFaceZ?.get()?.resolve('settings');
            return settings?.main_context ? settings : null;
        } catch {
            return null;
        }
    }

    function toggle() {
        const settings = getSettings();
        if (!settings) return;

        const context = settings.main_context;
        const next = !context.get(KEY);
        // Write to the active profile that already overrides the setting,
        // otherwise to the Default Profile (id 0).
        const profile = [...context.profiles()].find(p => p.has(KEY)) ?? settings.profile(0);
        if (!profile) return;

        // Forget any manual player-button toggle, so the change applies right away.
        document.querySelectorAll('video').forEach(v => { v._ffz_toggled = false; });

        profile.set(KEY, next);
        render();
    }

    function createButton() {
        const wrap = document.createElement('div');
        wrap.id = ID;
        wrap.className = 'tw-align-self-center tw-flex-grow-0 tw-flex-shrink-0 tw-relative tw-mg-x-05';
        wrap.innerHTML = `
            <div class="tw-inline-flex tw-relative ffz-il-tooltip__container">
                <button type="button" class="tw-align-items-center tw-align-middle tw-border-radius-medium tw-button-icon ffz-core-button ffz-core-button--border tw-inline-flex tw-interactive tw-justify-content-center tw-overflow-hidden tw-relative">
                    <span class="tw-button-icon__icon"><figure></figure></span>
                </button>
                <div class="ffz-il-tooltip ffz-il-tooltip--down ffz-il-tooltip--align-right"></div>
            </div>`;
        wrap.querySelector('button').addEventListener('click', toggle);
        return wrap;
    }

    // Only touch the DOM when something actually changed.
    function render() {
        const settings = getSettings();
        const ffzButton = document.querySelector('.ffz-top-nav');
        if (!settings || !ffzButton) return;

        let wrap = document.getElementById(ID);
        if (!wrap || wrap.parentNode !== ffzButton.parentNode) {
            wrap?.remove();
            wrap = createButton();
            ffzButton.before(wrap);
        }

        const on = !!settings.main_context.get(KEY);
        if (wrap.dataset.on === String(on)) return;
        wrap.dataset.on = String(on);

        const label = `Compressor by default: ${on ? 'ON' : 'OFF'}`;
        const button = wrap.querySelector('button');
        button.setAttribute('aria-label', label);
        button.setAttribute('aria-pressed', String(on));
        button.style.color = on ? '#a970ff' : '';
        wrap.querySelector('figure').className = on ? 'ffz-i-comp-on' : 'ffz-i-comp-off';
        wrap.querySelector('.ffz-il-tooltip').textContent = label;
    }

    // Twitch is a single-page app and FFZ loads late, so keep checking.
    setInterval(render, 1000);
})();
