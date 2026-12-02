import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ai as a,ii as o,ni as s,ri as c,ti as l}from"./index-thUkKZhw.js";import{n as u,t as d}from"./poi-header-b2o35_ix.js";import{n as f,r as p,t as m}from"./poi-object-Bng1POEr.js";import{n as h,t as g}from"./poi-selection-frame-DDsMtKxh.js";var _=l`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  height: 0;
  width: 0;
  --obc-poi-overlap: 0;
  --obc-poi-overlap-elements-opacity: 1;
  --obc-poi-label-opacity: 1;
  --obc-poi-label-visibility: visible;
  --obc-poi-overlap-pointer-events: auto;
  --obc-poi-transition-duration: 0.1s;
  --obc-poi-opacity-transition-duration: 0.1s;
  --obc-poi-overlap-object-bg: color-mix(
    in srgb,
    var(--normal-enabled-background-color) 50%,
    transparent
  );
  --obc-poi-overlap-object-border: rgba(0, 0, 0, 0.3);
  --obc-poi-overlap-wrapper-opacity: 0.6;
  --obc-poi-overlap-data-opacity: 0.6;
  --obc-poi-surface-shadow: 0px 2px 6px 0px rgba(0, 0, 0, 0.5);
}

.wrapper.overlap-opaque {
  --obc-poi-overlap-object-bg: var(--normal-enabled-background-color);
  --obc-poi-overlap-object-border: var(--overlay-border-outline-color);
  --obc-poi-overlap-wrapper-opacity: 1;
  --obc-poi-overlap-data-opacity: 1;
}

.wrapper {
  transform: translate(-50%, -100%);
  --obc-poi-color-transition-duration: 0.1s;
  padding: 0;
  position: relative;
  width: fit-content;
  background: transparent;

  display: flex;
  flex-direction: column;
  appearance: none;
  border: none;
  align-items: center;
  justify-content: center;

  user-select: none;
  pointer-events: var(--obc-poi-overlap-pointer-events, auto);
}

.wrapper .button-wrapper {
    position: relative;
    width: var(--maneuvering-components-poi-button-touch-target, 48px);
    min-height: var(--maneuvering-components-poi-button-touch-target, 48px);
    display: flex;
    align-items: center;
    justify-content: center;
  }

.wrapper.type-enhanced .button-wrapper {
      width: var(--maneuvering-components-poi-button-large-touch-target, 64px);
      height: var(--maneuvering-components-poi-button-large-touch-target, 64px);
    }

.wrapper.type-enhanced .alert-ring {
      width: 57px;
      height: 57px;
      clip-path: path(
        "M28.5 5 A23.5 23.5 0 1 0 28.51 5 Z M 0 0 H 57 V 57 H 0 Z"
      );
    }

/* Overlap state styles - applied via visual state */

.wrapper.value-overlapped {
    --obc-poi-overlap-elements-opacity: 0;
    --obc-poi-label-opacity: 0;
    --obc-poi-label-visibility: hidden;
    --obc-poi-overlap-pointer-events: none;
  }

.wrapper.value-overlapped .poi-object {
      --overlay-container-background-color: var(--obc-poi-overlap-object-bg);
      --overlay-border-outline-color: var(--obc-poi-overlap-object-border);
    }

/* Transition for elements that fade */

.wrapper .alert-ring,.wrapper .id-label,.wrapper .selection-frame {
    opacity: var(--obc-poi-overlap-elements-opacity, 1);
    pointer-events: var(--obc-poi-overlap-pointer-events, auto);
    transition: opacity var(--obc-poi-opacity-transition-duration) ease-out;
  }

.wrapper .icon {
    height: 100%;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

.wrapper:not(.has-data) .poi-object {
    --obc-poi-object-shadow: var(--obc-poi-surface-shadow);
  }

.wrapper .selection-frame {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }

.wrapper.alert-none .alert-ring {
      display: none;
    }

:is(.wrapper.alert-alarm,.wrapper.alert-level-high) .alert-ring {
      background: var(--alert-alarm-color);
      border-color: var(--alert-alarm-outline-color);
      outline-color: var(--alert-alarm-outline-color);
    }

.wrapper.alert-level-critical .alert-ring {
      background: var(--critical-enabled-background-color);
      border-color: var(--critical-enabled-border-color);
      outline-color: var(--critical-enabled-border-color);
    }

:is(.wrapper.alert-warning,.wrapper.alert-level-medium) .alert-ring {
      background: var(--alert-warning-color);
      border-color: var(--alert-warning-outline-color);
      outline-color: var(--alert-warning-outline-color);
    }

:is(.wrapper.alert-caution,.wrapper.alert-level-low) .alert-ring {
      background: var(--alert-caution-color);
      border-color: var(--alert-caution-outline-color);
      outline-color: var(--alert-caution-outline-color);
    }

.wrapper.alert-level-diagnostic .alert-ring {
      background: var(--notification-enabled-background-color);
      border-color: var(--notification-enabled-border-color);
      outline-color: var(--notification-enabled-border-color);
    }

.wrapper .alert-ring {
    position: absolute;
    margin: auto;
    width: 41px;
    height: 41px;
    border-radius: 100%;
    border: 0.5px solid var(--alert-caution-outline-color);
    outline: 0.5px solid var(--alert-caution-outline-color);
    outline-offset: -5px;
    /* make the inner center of the ring transparent */
    clip-path: path("M20.5 5 A15.5 15.5 0 1 0 20.51 5 Z M 0 0 H 41 V 41 H 0 Z");
  }

.wrapper .id-label {
    display: inline-flex;
    opacity: var(--obc-poi-label-opacity, 1);
    visibility: var(--obc-poi-label-visibility, visible);
    align-items: center;
    justify-content: center;
    transition: opacity var(--obc-poi-opacity-transition-duration) ease-out;
  }

/* prettier-ignore */

.wrapper:not(.has-data) {
  cursor: pointer;
}

.wrapper:not(.has-data):focus {
  outline: none;
}

.wrapper:not(.has-data) .poi-object::part(background-frame) {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper.activated:not(.has-data) .poi-object::part(background-frame) {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper:not(.has-data):hover .poi-object::part(background-frame) {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper:not(.has-data):active .poi-object::part(background-frame) {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper:not(.has-data):focus-visible .poi-object::part(background-frame) {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper:not(.has-data):disabled .poi-object::part(background-frame) {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.disabled:not(.has-data) .poi-object::part(background-frame) {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper:not(.has-data):disabled {
  cursor: not-allowed;
}

.wrapper.disabled:not(.has-data) {
  cursor: not-allowed;
}

.wrapper:not(.has-data) .id-label {
    position: absolute;
    left: 50%;
    bottom: 100%;
    transform: translateX(-50%);
    z-index: 1;
  }

.wrapper:not(.has-data) .poi-object {
    --flat-enabled-background-color: var(--normal-enabled-background-color);
    --flat-activated-background-color: var(--normal-enabled-background-color);
    --flat-hover-background-color: var(--normal-hover-background-color);
    --flat-pressed-background-color: var(--normal-pressed-background-color);
  }

.wrapper.has-data {
  cursor: pointer;
}

.wrapper.has-data:focus {
  outline: none;
}

.wrapper.has-data .visible-wrapper {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper.has-data.activated .visible-wrapper {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper.has-data:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.has-data:active .visible-wrapper {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper.has-data:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.has-data:disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.has-data.disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.has-data:disabled {
  cursor: not-allowed;
}

.wrapper.has-data.disabled {
  cursor: not-allowed;
}

.wrapper.has-data {
  transition: none;
}

.wrapper.has-data .visible-wrapper {
    position: absolute;
    inset: 0;
    border-radius: 6px;
    pointer-events: none;
  }

.wrapper.has-data:hover,
.wrapper.has-data:active,
.wrapper.has-data:focus-visible {
  transition: none;
}

.wrapper.has-data {
  transition:
    opacity var(--obc-poi-opacity-transition-duration) ease-out,
    box-shadow var(--obc-poi-transition-duration) ease-out,
    padding-top var(--obc-poi-transition-duration) ease-out;
}

.wrapper:not(.has-data) .poi-object::part(background-frame) {
  border-color: var(--overlay-border-outline-color);
  transition:
    width var(--obc-poi-size-transition-duration, 0.1s) ease-out,
    height var(--obc-poi-size-transition-duration, 0.1s) ease-out,
    bottom var(--obc-poi-size-transition-duration, 0.1s) ease-out;
}

/* Explicit interaction fallback for POI frame. Keeps behavior even if mixin output changes. */
@media (hover: hover) {
  .wrapper:not(.value-overlapped):not(.has-data):hover
    .poi-object::part(background-frame) {
    background-color: var(--flat-hover-background-color);
  }
}

.wrapper:not(.value-overlapped):not(.has-data):active
  .poi-object::part(background-frame) {
  background-color: var(--flat-pressed-background-color);
}

.wrapper:not(.value-overlapped):not(.has-data):focus-visible
  .poi-object::part(background-frame) {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
}

.wrapper.layout-inline {
  transform: translate(-50%, -100%);
}

/* Overlap alert color styles */
.wrapper.value-overlapped.alert-alarm,.wrapper.value-overlapped.alert-level-high {
    --overlay-container-background-color: var(--alert-alarm-color, #e30019);
    --overlay-border-outline-color: var(--alert-alarm-outline-color);
  }
.wrapper.value-overlapped.alert-alarm .poi-object,.wrapper.value-overlapped.alert-level-high .poi-object {
    --overlay-container-background-color: var(--alert-alarm-color, #e30019);
    --overlay-border-outline-color: var(--alert-alarm-outline-color);
  }
.wrapper.value-overlapped.alert-level-critical {
    --overlay-container-background-color: var(
      --critical-enabled-background-color
    );
    --overlay-border-outline-color: var(--critical-enabled-border-color);
  }
.wrapper.value-overlapped.alert-level-critical .poi-object {
    --overlay-container-background-color: var(
      --critical-enabled-background-color
    );
    --overlay-border-outline-color: var(--critical-enabled-border-color);
  }
.wrapper.value-overlapped.alert-warning,.wrapper.value-overlapped.alert-level-medium {
    --overlay-container-background-color: var(--alert-warning-color, #fe9413);
    --overlay-border-outline-color: var(--alert-warning-outline-color);
  }
.wrapper.value-overlapped.alert-warning .poi-object,.wrapper.value-overlapped.alert-level-medium .poi-object {
    --overlay-container-background-color: var(--alert-warning-color, #fe9413);
    --overlay-border-outline-color: var(--alert-warning-outline-color);
  }
.wrapper.value-overlapped.alert-caution,.wrapper.value-overlapped.alert-level-low {
    --overlay-container-background-color: var(--alert-caution-color, #ffdb42);
    --overlay-border-outline-color: var(--alert-caution-outline-color);
  }
.wrapper.value-overlapped.alert-caution .poi-object,.wrapper.value-overlapped.alert-level-low .poi-object {
    --overlay-container-background-color: var(--alert-caution-color, #ffdb42);
    --overlay-border-outline-color: var(--alert-caution-outline-color);
  }
.wrapper.value-overlapped.alert-level-diagnostic {
    --overlay-container-background-color: var(
      --notification-enabled-background-color
    );
    --overlay-border-outline-color: var(--notification-enabled-border-color);
  }
.wrapper.value-overlapped.alert-level-diagnostic .poi-object {
    --overlay-container-background-color: var(
      --notification-enabled-background-color
    );
    --overlay-border-outline-color: var(--notification-enabled-border-color);
  }

.wrapper.value-overlapped.alert-caution .poi-object::part(background-frame),
.wrapper.value-overlapped.alert-level-low .poi-object::part(background-frame) {
  background-color: var(--alert-caution-color, #ffdb42);
  border-color: var(--alert-caution-outline-color);
}

.wrapper.value-overlapped.alert-warning .poi-object::part(background-frame),
.wrapper.value-overlapped.alert-level-medium
  .poi-object::part(background-frame) {
  background-color: var(--alert-warning-color, #fe9413);
  border-color: var(--alert-warning-outline-color);
}

.wrapper.value-overlapped.alert-alarm .poi-object::part(background-frame),
.wrapper.value-overlapped.alert-level-high .poi-object::part(background-frame) {
  background-color: var(--alert-alarm-color, #e30019);
  border-color: var(--alert-alarm-outline-color);
}

.wrapper.value-overlapped.alert-level-critical
  .poi-object::part(background-frame) {
  background-color: var(--critical-enabled-background-color);
  border-color: var(--critical-enabled-border-color);
}

.wrapper.value-overlapped.alert-level-diagnostic
  .poi-object::part(background-frame) {
  background-color: var(--notification-enabled-background-color);
  border-color: var(--notification-enabled-border-color);
}

::slotted(:not([slot])) {
  width: 100%;
  height: 100%;
}

.wrapper.has-data {
  position: relative;
  border-radius: 6px;
  border: 1px solid var(--overlay-border-outline-color);
  background: var(--overlay-container-background-color);
}

.wrapper.has-data .alert-ring {
    position: absolute;
    width: calc(100% + 6px);
    height: calc(100% + 6px);
    clip-path: none;
    border-radius: 8px;
    outline: transparent 4px solid;
    border: transparent 5px solid;
    outline-offset: -4.5px;
    background-color: unset;
  }

.alert-none :is(.wrapper.has-data .alert-ring) {
      display: none;
    }

.alert-caution :is(.wrapper.has-data .alert-ring),.alert-level-low :is(.wrapper.has-data .alert-ring) {
      border-color: var(--alert-caution-outline-color);
      outline-color: var(--alert-caution-color);
    }

.alert-warning :is(.wrapper.has-data .alert-ring),.alert-level-medium :is(.wrapper.has-data .alert-ring) {
      border-color: var(--alert-warning-outline-color);
      outline-color: var(--alert-warning-color);
    }

.alert-alarm :is(.wrapper.has-data .alert-ring),.alert-level-high :is(.wrapper.has-data .alert-ring) {
      border-color: var(--alert-alarm-outline-color);
      outline-color: var(--alert-alarm-color);
    }

.alert-level-critical :is(.wrapper.has-data .alert-ring) {
      border-color: var(--critical-enabled-border-color);
      outline-color: var(--critical-enabled-background-color);
    }

.alert-level-diagnostic :is(.wrapper.has-data .alert-ring) {
      border-color: var(--notification-enabled-border-color);
      outline-color: var(--notification-enabled-background-color);
    }

.wrapper.has-data .id-label {
    position: absolute;
    top: -9.5px;
    box-shadow: none;
    z-index: 1;
  }

.wrapper.has-data .poi-object {
    --obc-poi-object-shadow: none;
    flex-shrink: 0;
  }

.wrapper.has-data .relation-wrapper {
    display: flex;
    padding: 0 6px 4px 6px;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    align-self: stretch;
  }

:is(.wrapper.has-data .relation-wrapper) .relation {
      width: var(--maneuvering-components-poi-button-icon-size);
      height: var(--maneuvering-components-poi-button-icon-size);
      color: var(--element-neutral-color);
    }

.wrapper.has-data.is-aton-diamond {
  box-shadow: var(--obc-poi-surface-shadow);
}

.wrapper.has-data.is-aton-diamond .poi-object {
    --obc-poi-aton-object-shadow-opacity: 0;
  }

/* Overlap state for has-data variant - keep layout, hide values */
.wrapper.value-overlapped.has-data {
  --obc-poi-overlapped-data-bg: var(--overlay-container-background-color);
  --obc-poi-overlapped-data-border: var(--overlay-border-outline-color);
  opacity: var(--obc-poi-overlap-data-opacity, 0.6);
  padding-top: var(--maneuvering-components-poi-button-overlap-offset-padding);
  box-shadow: var(--obc-poi-surface-shadow);
}
.wrapper.value-overlapped.has-data .button-wrapper {
    visibility: hidden;
    pointer-events: none;
  }
.wrapper.value-overlapped.has-data .button-wrapper {
    visibility: hidden;
    pointer-events: none;
  }
.wrapper.value-overlapped.has-data .data-wrapper,.wrapper.value-overlapped.has-data .relation-wrapper,.wrapper.value-overlapped.has-data .button-wrapper .poi-object,.wrapper.value-overlapped.has-data .button-wrapper .selection-frame {
    opacity: 0;
    pointer-events: none;
  }
.wrapper.value-overlapped.has-data .poi-object {
    --overlay-container-background-color: var(--obc-poi-overlapped-data-bg);
    --overlay-border-outline-color: var(--obc-poi-overlapped-data-border);
  }

.wrapper.value-overlapped:not(.has-data) {
  opacity: var(--obc-poi-overlap-wrapper-opacity, 0.6);
}

.wrapper.value-overlapped.has-data.alert-caution,
.wrapper.value-overlapped.has-data.alert-level-low {
  background: var(--alert-caution-color, #ffdb42);
  border-color: var(--alert-caution-outline-color);
}

.wrapper.value-overlapped.has-data.alert-warning,
.wrapper.value-overlapped.has-data.alert-level-medium {
  background: var(--alert-warning-color, #fe9413);
  border-color: var(--alert-warning-outline-color);
}

.wrapper.value-overlapped.has-data.alert-alarm,
.wrapper.value-overlapped.has-data.alert-level-high {
  background: var(--alert-alarm-color, #e30019);
  border-color: var(--alert-alarm-outline-color);
}

.wrapper.value-overlapped.has-data.alert-level-critical {
  background: var(--critical-enabled-background-color);
  border-color: var(--critical-enabled-border-color);
}

.wrapper.value-overlapped.has-data.alert-level-diagnostic {
  background: var(--notification-enabled-background-color);
  border-color: var(--notification-enabled-border-color);
}

.wrapper.value-overlapped:not(.layout-inline).has-data {
  width: var(--maneuvering-components-poi-button-touch-target, 48px);
  min-width: var(--maneuvering-components-poi-button-touch-target, 48px);
  max-width: var(--maneuvering-components-poi-button-touch-target, 48px);
  height: 96px;
}

.wrapper.layout-inline.value-overlapped.has-data {
  padding-top: 0;
  height: var(--obc-poi-group-overlap-height, auto);
  transform: translate(
    -50%,
    calc(-100% - var(--obc-poi-group-overlap-shift, 0px))
  );
}

.wrapper.has-data .data-wrapper,
.wrapper.has-data .relation-wrapper,
.wrapper.has-data .button-wrapper .poi-object,
.wrapper.has-data .button-wrapper .selection-frame {
  transition: opacity var(--obc-poi-opacity-transition-duration) ease-out;
}

.data-wrapper {
  opacity: var(--obc-poi-data-content-opacity, 1);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--maneuvering-components-poi-button-data-padding-vertical) 0;
  gap: calc(var(--maneuvering-components-poi-button-data-gap) * 2);
}

.has-header .data-wrapper {
    padding-top: calc(
      var(--maneuvering-components-poi-id-tag-container-height) +
        var(--maneuvering-components-poi-button-data-padding-vertical)
    );
  }

.data-wrapper .data {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: relative;
  }

:is(.data-wrapper .data) .value {
      color: var(--element-active-color);
      text-align: center;
      font-family: var(--global-typography-font-family);
      font-size: var(--global-typography-instrument-value-small-font-size);
      line-height: var(--global-typography-instrument-value-small-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

:is(.data-wrapper .data) .label {
      color: var(--element-neutral-color);
      text-align: center;
      font-family: var(--global-typography-font-family);
      font-size: var(--global-typography-instrument-label-font-size);
      line-height: var(--global-typography-instrument-label-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

:is(.data-wrapper .data) .unit {
      color: var(--element-neutral-color);
      text-align: center;
      font-family: var(--global-typography-font-family);
      font-size: var(--global-typography-instrument-unit-font-size);
      line-height: var(--global-typography-instrument-unit-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

:is(.data-wrapper .data):not(:last-child)::after {
      content: "";
      position: absolute;
      display: block;
      width: 32px;
      height: 1px;
      bottom: calc(
        var(--maneuvering-components-poi-button-data-gap) * -1 - 0.5px
      );
      border-radius: 1px;
      background-color: var(--overlay-border-outline-color);
    }

.relation-wrapper {
  opacity: var(--obc-poi-data-content-opacity, 1);
}
`,v=a({ObcPoiButton:()=>T,ObcPoiButtonLayout:()=>b,ObcPoiButtonState:()=>x,ObcPoiButtonType:()=>y,PoiButtonVisualState:()=>S,resolvePoiButtonTypeFromBoxSize:()=>w}),y=function(e){return e.Button=`button`,e.Enhanced=`enhanced`,e}({}),b=function(e){return e.Anchored=`anchored`,e.Inline=`inline`,e}({}),x=function(e){return e.Enabled=`enabled`,e.Caution=`caution`,e.Warning=`warning`,e.Alarm=`alarm`,e.LevelCritical=`level-critical`,e.LevelHigh=`level-high`,e.LevelMedium=`level-medium`,e.LevelLow=`level-low`,e.LevelDiagnostic=`level-diagnostic`,e}({}),S=function(e){return e.Unchecked=`unchecked`,e.Checked=`checked`,e.Activated=`activated`,e.Overlapped=`overlapped`,e}({}),C=3200;function w(e,t,n=C){let r=Number(e),i=Number(t);return!Number.isFinite(r)||!Number.isFinite(i)||r<=0||i<=0?`button`:r*i>=n?`enhanced`:`button`}var T=class extends n{constructor(...e){super(...e),this.relativeDirection=0,this.selected=!1,this.layout=`anchored`,this.hasHeader=!1,this.state=`enabled`,this.value=`unchecked`,this.overlapOpaque=!1,this.type=`button`,this.inExpandedGroup=!1,this.data=[],this.hasRelation=!1,this.headerContent=``,this.handleLightSlotChange=()=>{this.requestUpdate(),this.syncSlottedHeaderState()},this.handleHeaderSlotChange=()=>{this.syncSlottedHeaderState()}}connectedCallback(){super.connectedCallback(),this.addEventListener(`slotchange`,this.handleLightSlotChange),this.setupHeaderContentObserver()}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`slotchange`,this.handleLightSlotChange),this.headerContentObserver?.disconnect(),this.headerContentObserver=void 0}setupHeaderContentObserver(){this.headerContentObserver?.disconnect(),this.headerContentObserver=new MutationObserver(e=>{for(let t of e)if(t.type===`childList`||t.type===`attributes`&&t.target instanceof HTMLElement&&t.target.getAttribute(`slot`)===`header`){this.requestUpdate();return}}),this.headerContentObserver.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`slot`]})}get hasData(){return this.data.length>0}get alertClassSuffix(){return this.state===`enabled`?`none`:this.state}get resolvedHeaderState(){switch(this.state){case`caution`:return d.Caution;case`warning`:return d.Warning;case`alarm`:return d.Alarm;case`level-critical`:return d.LevelCritical;case`level-high`:return d.LevelHigh;case`level-medium`:return d.LevelMedium;case`level-low`:return d.LevelLow;case`level-diagnostic`:return d.LevelDiagnostic;default:return d.Selected}}get hasHeaderContent(){for(let e of this.querySelectorAll(`[slot="header"]`))if(e instanceof HTMLSlotElement){if(e.assignedElements({flatten:!0}).length>0)return!0}else return!0;return!1}get hasGeneratedHeaderContent(){return this.headerContent.trim().length>0}syncSlottedHeaderState(){let e=this.renderRoot.querySelector(`slot[name="header"]`);if(!e)return;let t=this.resolvedHeaderState,n=e.assignedElements({flatten:!0}),r=new Set;for(let e of n){e.matches(`obc-poi-header`)&&r.add(e);for(let t of e.querySelectorAll(`obc-poi-header`))r.add(t)}for(let e of r)e.state=t,e.setAttribute(`state`,t)}updated(e){this.syncSlottedHeaderState()}renderHeader(){return!this.hasHeader||!this.hasHeaderContent&&!this.hasGeneratedHeaderContent?i:e`
      <div class="id-label">
        ${this.hasHeaderContent?e`<slot
                name="header"
                @slotchange=${this.handleHeaderSlotChange}
              ></slot>`:e`<obc-poi-header
                .content=${this.headerContent}
                .state=${this.resolvedHeaderState}
                .type=${u.Id}
              ></obc-poi-header>`}
      </div>
    `}get poiObjectType(){return this.type===`enhanced`?p.Large:p.Regular}get poiObjectState(){return this.value===`overlapped`?m.Overlapped:this.hasData?this.value===`activated`?m.Activated:this.value===`checked`?m.StaticChecked:m.StaticUnchecked:this.value===`activated`?m.Activated:this.value===`checked`?m.Checked:m.Unchecked}render(){return this.hasData?this.renderWithData():this.renderButton()}renderPoiObject(){return e`
      <obc-poi-object
        class="poi-object"
        .type=${this.poiObjectType}
        .objectStyle=${f.Regular}
        .state=${this.poiObjectState}
        .interactive=${!1}
      >
        <span
          class="icon"
          style="transform: rotate(${this.relativeDirection}deg);"
        >
          <slot></slot>
        </span>
      </obc-poi-object>
    `}renderButton(){return e`
      <button
        type="button"
        class=${t({wrapper:!0,selected:this.selected,[`alert-${this.alertClassSuffix}`]:!0,[`type-${this.type}`]:!0,[`value-${this.value}`]:!0,[`layout-${this.layout}`]:!0,"overlap-opaque":this.overlapOpaque,expanded:this.inExpandedGroup})}
      >
        ${this.renderHeader()}
        <div class="button-wrapper">
          ${this.renderSelectionFrame()} ${this.renderPoiObject()}
          <div class="alert-ring"></div>
        </div>
      </button>
    `}renderWithData(){return e`
      <button
        type="button"
        class=${t({wrapper:!0,"has-data":!0,selected:this.selected,"has-header":this.hasHeader&&(this.hasHeaderContent||this.hasGeneratedHeaderContent),[`alert-${this.alertClassSuffix}`]:!0,[`type-${this.type}`]:!0,[`value-${this.value}`]:!0,[`layout-${this.layout}`]:!0,"overlap-opaque":this.overlapOpaque,expanded:this.inExpandedGroup})}
      >
        <div class="visible-wrapper"></div>
        ${this.renderHeader()}
        <div class="data-wrapper">
          ${this.data.map(t=>e`<div class="data">
                <div class="value">${t.value}</div>
                <div class="label">${t.label}</div>
                <div class="unit">${t.unit}</div>
              </div>`)}
        </div>
        <div class="button-wrapper">
          ${this.renderSelectionFrame()} ${this.renderPoiObject()}
        </div>
        ${this.hasRelation?e`<div class="relation-wrapper" part="relation-wrapper">
                <slot name="relation" class="relation" part="relation"></slot>
              </div>`:i}
        <div class="alert-ring"></div>
      </button>
    `}get selectionFrameType(){return this.type===`enhanced`?h.Enhanced:h.Button}get selectionFrameState(){return this.state===`enabled`?g.Regular:g.Alert}renderSelectionFrame(){return!this.selected||this.layout===`inline`?i:e`
      <obc-poi-selection-frame
        class="selection-frame"
        .type=${this.selectionFrameType}
        .state=${this.selectionFrameState}
      ></obc-poi-selection-frame>
    `}static{this.styles=s(_)}};c([r({type:Number})],T.prototype,`relativeDirection`,void 0),c([r({type:Boolean})],T.prototype,`selected`,void 0),c([r({type:String})],T.prototype,`layout`,void 0),c([r({type:Boolean})],T.prototype,`hasHeader`,void 0),c([r({type:String})],T.prototype,`state`,void 0),c([r({type:String})],T.prototype,`value`,void 0),c([r({type:Boolean})],T.prototype,`overlapOpaque`,void 0),c([r({type:String})],T.prototype,`type`,void 0),c([r({type:Boolean})],T.prototype,`inExpandedGroup`,void 0),c([r({type:Array,attribute:!1})],T.prototype,`data`,void 0),c([r({type:Boolean})],T.prototype,`hasRelation`,void 0),c([r({type:String,attribute:`header-content`})],T.prototype,`headerContent`,void 0),T=c([o(`obc-poi-button`)],T);export{v as a,S as i,x as n,w as o,y as r,T as t};