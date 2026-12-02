import{ti as e}from"./index-h7jRc6dQ.js";var t=e`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: inline-block;
}

/* ---- Slot grid ----
 * The box is (2n-1) touch-target slots; the selected thumb always sits in the
 * center slot, so the box never changes size with the selection. */
.shuffle {
  --shuffle-slot-size: var(--global-size-spacing-touch-target-min);
  --_shuffle-slot-count: 1;
  --_shuffle-window-offset: 0;
  position: relative; /* containing block for the sliding .window */
  width: calc(var(--_shuffle-slot-count) * var(--shuffle-slot-size));
  height: var(--shuffle-slot-size);
}

.shuffle.vertical {
  width: var(--shuffle-slot-size);
  height: calc(var(--_shuffle-slot-count) * var(--shuffle-slot-size));
}

/* The window holds the n thumbs in logical order and slides by whole slots so
 * the selected one lands in the center; the box above stays put. */
.window {
  position: absolute; /* slides inside the fixed-size .shuffle box */
  top: 0;
  left: 0;
  display: flex;
  transform: translateX(
    calc(var(--_shuffle-window-offset) * var(--shuffle-slot-size))
  );
  transition: transform 100ms ease-out; /* TODO(designer): Figma is WIP and specifies no motion */
}

.shuffle.vertical .window {
  flex-direction: column;
  transform: translateY(
    calc(var(--_shuffle-window-offset) * var(--shuffle-slot-size))
  );
}

@media (prefers-reduced-motion: reduce) {
  .window {
    transition: none;
  }
}

/* The track is inset to the visual target height so it aligns with the thumbs'
 * visible wrappers, not with the touch slots. */
.track {
  border-color: var(--indent-enabled-border-color);
  background-color: var(--indent-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--indent-enabled-border-color);
  --base-background-color: var(--indent-enabled-background-color);
  position: absolute;
  inset: calc(
      (
          var(--shuffle-slot-size) -
            var(--global-size-spacing-visual-target-min)
        ) /
        2
    )
    0;
  border-radius: var(--global-border-radius-border-radius-base);
  box-sizing: border-box; /* the mixin border must not grow the track past the slots */
}

.shuffle.vertical .track {
  inset: 0
    calc(
      (
          var(--shuffle-slot-size) -
            var(--global-size-spacing-visual-target-min)
        ) /
        2
    );
}

/* ---- Thumbs ----
 * Two-layer pattern: the button is the touch target and focus-ring layer, the
 * .visible-wrapper is the visual target. */
.thumb {
  position: relative;
  width: var(--shuffle-slot-size);
  height: var(--shuffle-slot-size);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0; /* a slot never shrinks below the touch target */
  padding: 0;
  margin: 0;
  border: none;
  background: none;
  cursor: pointer;
}

button.thumb {
  cursor: pointer;
}

button.thumb:focus {
  outline: none;
}

button.thumb .visible-wrapper {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

button.thumb.activated .visible-wrapper {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

button.thumb:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

button.thumb:active .visible-wrapper {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

button.thumb:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

button.thumb:disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

button.thumb.disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

button.thumb:disabled {
  cursor: not-allowed;
}

button.thumb.disabled {
  cursor: not-allowed;
}

.visible-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: var(--global-size-spacing-visual-target-min);
  box-sizing: border-box;
  border-radius: var(--global-border-radius-border-radius-base);
  color: var(--automation-symbol-static-background-color);
}

.thumb.selected {
  cursor: default; /* clicking the selected position is a no-op */
}

.thumb.selected .visible-wrapper {
  background-color: var(--automation-connector-on-background-color);
  border: 1px solid var(--automation-connector-on-border-color);
  color: var(--automation-symbol-on-border-color);
}

.shuffle.vertical .visible-wrapper {
  width: var(--global-size-spacing-visual-target-min);
  height: 100%;
}

.icon-container {
  width: var(--global-size-spacing-icon-icon-size-regular);
  height: var(--global-size-spacing-icon-icon-size-regular);
}

.shuffle.vertical .icon-container {
  transform: rotate(-90deg); /* symbols are drawn for horizontal flow */
}

.icon-container > * {
  width: 100%;
  height: 100%;
}
`;export{t};