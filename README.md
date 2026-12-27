# FFZ Compressor Default Toggle

A userscript that adds a button to Twitch’s top bar for toggling [FrankerFaceZ](https://www.frankerfacez.com/)’s **Enable the compressor by default** setting, without opening the FFZ Control Center.

## Features

- One-click toggle, next to the FFZ button
- Icon turns purple when the setting is on, and the tooltip shows the current state
- Applies to the current stream, even after using the player’s compressor button
- Uses FFZ’s own settings system, so the change is saved like any other FFZ setting

## Requirements

- [FrankerFaceZ](https://www.frankerfacez.com/), with the audio compressor enabled (**Player » Compressor**)
- A userscript manager such as [Violentmonkey](https://violentmonkey.github.io/) or [Tampermonkey](https://www.tampermonkey.net/)

## Installation

1. Install a userscript manager.
2. Open [ffz-compressor-toggle.user.js](https://raw.githubusercontent.com/vexxowo/FFZ-Compressor-Default-Toggle/main/ffz-compressor-toggle.user.js) and confirm the installation.
3. Reload Twitch. The button can take a few seconds to appear while FFZ loads.

## Usage

Click the button to switch the default compressor on or off.

If an active FFZ profile already sets this option, the button changes that profile. Otherwise, it changes the **Default Profile**.

## Troubleshooting

If the button doesn’t appear, check that FrankerFaceZ is running and that its own button is visible in the top bar. If the problem continues, open an issue with your browser, userscript manager and any console errors.

## Disclaimer

This is an unofficial script. It isn’t affiliated with FrankerFaceZ or Twitch, and it relies on FFZ internals that may change in a future update.

## License

MIT
