import{$r as e,Nr as t,Pr as n,Xr as r,Yr as i,Zr as a,ii as o,lr as s,ni as c,ri as l,ti as u,yr as d}from"./index-h7jRc6dQ.js";import"./icon-com-mic-muted-google-BWZs1978.js";import"./icon-com-microphone-B5kA8Obq.js";import"./icon-settings-iec-CyH2ok8e.js";import"./icon-sound-muted-Cj5hSI0H.js";import"./icon-sound-DCOYSZX2.js";import"./icon-wifi2-google-kK7LEm4Z.js";import"./icon-wifi2-off-google-BIUVoq_u.js";import"./accordion-item-BLpvhCyM.js";import"./audio-output-Nyd6Jduc.js";import"./slider-BeBJuncu.js";import"./battery-icon-Dc7UR7XH.js";import"./toggle-switch-BINpEfzX.js";import"./radio-C2ERny20.js";import"./icon-check-button-CUKgAmsG.js";var f=u`* {
    -webkit-tap-highlight-color: transparent;
}

:host([popover]) {
    /* The browser pins a popover to all four edges and lets the automatic
       margins centre it. Unpinning drops it back where it would normally sit,
       for the consumer to position from. */
    inset: auto;
    margin: 0;

    padding: 0;
    border: none;
    background: none;
    color: inherit;

    /* The menus scroll their own content. */
    overflow: visible;

    /* The browser shrink-wraps a popover to its contents. */
    width: auto;
    height: auto;
  }

* {
  box-sizing: border-box;
}

.wrapper {
  display: flex;
  user-select: none;
  width: var(--global-size-spacing-column-width);
  flex-direction: column;
  align-items: flex-start;
  border-radius: var(--app-components-system-menu-border-radius);
  background: var(--container-global-color);
  box-shadow: var(--shadow-floating);
  overflow: hidden;
}

.wrapper .group {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
  }

:is(.wrapper .group):not(:last-child) {
      border-bottom: 1px solid var(--border-divider-color);
    }

.wrapper.condensed .content-container {
    padding-top: var(--app-components-system-menu-padding-vertical);
    padding-right: 0;
  }

:is(.wrapper button.title-container) {
    border-color: var(--flat-enabled-border-color);
    background-color: var(--flat-enabled-background-color);
    border-width: 1px;
    border-style: solid;
    cursor: pointer;
    --base-border-color: var(--flat-enabled-border-color);
    --base-background-color: var(--flat-enabled-background-color);
}

:is(.wrapper button.title-container):focus {
    outline: none;
}

.activated:is(.wrapper button.title-container) {
    border-color: var(--flat-activated-border-color);
    background-color: var(--flat-activated-background-color);
    --base-border-color: var(--flat-activated-border-color);
    --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

:is(.wrapper button.title-container):hover {
        border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
        background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
    }
}

:is(.wrapper button.title-container):active {
    border-color: var(--flat-pressed-border-color);
    background-color: var(--flat-pressed-background-color);
}

:is(.wrapper button.title-container):focus-visible {
    outline-color: var(--border-focus-color);
    outline-width: var(--global-size-spacing-border-weight-focusframe);
    outline-style: solid;
    border-color: var(--container-global-color);
    z-index: 1;
}

:is(.wrapper button.title-container):disabled {
    border-color: var(--flat-disabled-border-color);
    background-color: var(--flat-disabled-background-color);
    cursor: not-allowed;
    color: var(--on-flat-disabled-color) !important;
}

.disabled:is(.wrapper button.title-container) {
    border-color: var(--flat-disabled-border-color);
    background-color: var(--flat-disabled-background-color);
    cursor: not-allowed;
    color: var(--on-flat-disabled-color) !important;
}

.wrapper button.title-container {
    appearance: none;
    border: none;
    background: none;
  }

.wrapper .title-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    color: var(--element-neutral-color);
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-overline-font-weight);
    font-size: var(--global-typography-ui-overline-font-size);
    line-height: var(--global-typography-ui-overline-line-height);
    letter-spacing: var(--global-typography-ui-overline-letter-spacing);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    padding-left: var(--app-components-system-menu-margin-horizontal);
    min-height: var(--app-components-system-menu-touch-target-size);
  }

.sub-menu-title:is(.wrapper .title-container) {
      justify-content: flex-start;
      padding: var(--app-components-system-menu-margin-horizontal)
        var(--app-components-system-menu-margin-horizontal)
        var(--app-components-system-menu-padding-vertical)
        var(--app-components-system-menu-margin-horizontal);
    }

:is(.wrapper .title-container) .title {
      padding: 0 var(--app-components-system-button-label-spacing);
    }

:is(.wrapper .title-container) .icon-container {
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: var(--global-size-spacing-touch-target-min);
    }

:is(:is(.wrapper .title-container) .icon-container) .icon {
        width: var(--ui-components-icon-button-icon-size);
        height: var(--global-size-spacing-icon-icon-size-regular);
      }

.settings:is(.wrapper .title-container) {
      justify-content: flex-start;
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-font-weight);
      font-size: var(--global-typography-ui-body-font-size);
      line-height: var(--global-typography-ui-body-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      padding: var(--app-components-user-menu-padding-vertical)
        var(--app-components-user-menu-margin-horizontal);
    }

.settings:is(.wrapper .title-container) .icon-container {
        min-width: unset;
        padding-left: var(
          --menu-navigation-components-navigation-item-padding-horizontal
        );
      }

.settings:is(.wrapper .title-container) .icon {
        width: var(--menu-navigation-components-navigation-item-icon-size);
        height: var(--menu-navigation-components-navigation-item-icon-size);
        color: var(--element-neutral-color);
      }

.settings:is(.wrapper .title-container) .title {
        min-height: var(--global-size-spacing-touch-target-min);
        display: flex;
        align-items: center;
        justify-content: flex-start;
      }

.wrapper .content-container {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
    padding: 0 var(--app-components-system-menu-margin-horizontal)
      var(--app-components-system-menu-padding-vertical)
      var(--app-components-system-menu-margin-horizontal);
  }

:is(.wrapper .content-container) .action-container {
      display: flex;
      align-items: center;
      flex: 1 0 0;
      padding: 0 var(--app-components-system-menu-padding-horizontal);
    }

:is(:is(.wrapper .content-container) .action-container.control-hidden) .content-item-value {
        padding-left: 0;
      }

:is(:is(.wrapper .content-container) .action-container.control-hidden) .content-item-slider {
        margin-left: calc(
          -1 *
            (
              var(--app-components-system-menu-padding-vertical) +
                var(--ui-components-icon-button-padding-vertical)
            )
        );
      }

:is(.wrapper .content-container) .content-item-btn {
      min-height: var(--ui-components-icon-button-touch-target-size);
    }

:is(.wrapper .content-container) .content-item-value {
      padding: 0 var(--app-components-system-menu-spacing-large);
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-active-font-weight);
      font-size: var(--global-typography-ui-body-active-font-size);
      line-height: var(--global-typography-ui-body-active-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      color: var(--element-active-color);
      flex-grow: 1;
      min-height: var(--app-components-system-menu-touch-target-size);
      display: flex;
      align-items: center;
    }

.disabled:is(:is(.wrapper .content-container) .content-item-value) {
        color: var(--element-neutral-color);
        font-family: var(--global-typography-font-family);
        font-weight: var(--global-typography-ui-body-font-weight);
        font-size: var(--global-typography-ui-body-font-size);
        line-height: var(--global-typography-ui-body-line-height);
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      }

:is(.wrapper .content-container) .content-item-slider {
      flex-grow: 1;
    }

.battery-container:is(.wrapper .content-container) {
      justify-content: space-between;
    }

:is(.wrapper .content-container) .battery {
      color: var(--element-active-color);
      display: flex;
      padding: var(--app-components-system-menu-padding-vertical) 0;
      align-items: center;
      justify-content: flex-start;
      gap: var(--app-components-system-menu-spacing);
    }

:is(:is(.wrapper .content-container) .battery) obc-battery-icon {
        width: var(--global-size-spacing-icon-icon-size-regular);
        height: var(--global-size-spacing-icon-icon-size-regular);
        color: var(--element-neutral-color);
      }

:is(:is(.wrapper .content-container) .battery) .percentage {
        font-family: var(--global-typography-font-family);
        font-weight: var(--global-typography-ui-body-active-font-weight);
        font-size: var(--global-typography-ui-body-active-font-size);
        line-height: var(--global-typography-ui-body-active-line-height);
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      }

:is(:is(.wrapper .content-container) .battery) .status {
        font-family: var(--global-typography-font-family);
        font-weight: var(--global-typography-ui-body-font-weight);
        font-size: var(--global-typography-ui-body-font-size);
        line-height: var(--global-typography-ui-body-line-height);
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      }

.wrapper.small-screen {
    width: var(--global-size-spacing-column-width);
    height: calc(var(--global-size-spacing-column-width) * 375 / 320);
  }

.wrapper.small-screen .small-screen-content {
      flex: 1;
      width: 100%;
      overflow-y: auto;
      overflow-x: hidden;
      display: flex;
      flex-direction: column;
    }

.wrapper.small-screen .small-screen-header {
      display: flex;
      flex-direction: column;
      padding: 0 var(--app-components-system-menu-margin-horizontal)
        var(--app-components-system-menu-padding-vertical);
    }

.wrapper.small-screen .small-screen-title-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: var(--app-components-system-menu-touch-target-size);
      padding: 0 var(--app-components-system-menu-padding-horizontal);
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-overline-font-weight);
      font-size: var(--global-typography-ui-overline-font-size);
      line-height: var(--global-typography-ui-overline-line-height);
      letter-spacing: var(--global-typography-ui-overline-letter-spacing);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      color: var(--element-neutral-color);
    }

:is(.wrapper.small-screen .small-screen-title-row) obc-toggle-switch {
        flex-grow: 0;
      }

.wrapper.small-screen .small-screen-controls-row {
      display: flex;
      align-items: center;
      gap: var(--app-components-system-menu-spacing);
      min-height: var(--app-components-system-menu-touch-target-size);
      padding: 0 var(--app-components-system-menu-padding-horizontal);
    }

:is(.wrapper.small-screen .small-screen-controls-row) .small-screen-audio-output {
        flex-grow: 1;
      }

.wrapper.small-screen .small-screen-slider-container {
      display: flex;
      align-items: center;
      flex-grow: 1;
      gap: 0;
    }

:is(.wrapper.small-screen .small-screen-slider-container) .small-screen-slider {
        flex-grow: 1;
        margin-right: -10px;
      }

.wrapper.small-screen .small-screen-volume-label {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-button-font-weight);
      font-size: var(--global-typography-ui-button-font-size);
      line-height: var(--global-typography-ui-button-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      color: var(--element-active-color);
      width: 40px;
      flex-shrink: 0;
      text-align: right;
    }

.wrapper.small-screen .small-screen-battery-info {
      display: flex;
      align-items: center;
      gap: var(--app-components-system-menu-spacing);
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-active-font-weight);
      font-size: var(--global-typography-ui-body-active-font-size);
      line-height: var(--global-typography-ui-body-active-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      color: var(--element-active-color);
    }

:is(.wrapper.small-screen .small-screen-battery-info) obc-battery-icon {
        width: var(--global-size-spacing-icon-icon-size-regular);
        height: var(--global-size-spacing-icon-icon-size-regular);
        color: var(--instrument-enhanced-secondary-color);
      }

.wrapper.small-screen .small-screen-battery-level {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-active-font-weight);
      font-size: var(--global-typography-ui-body-active-font-size);
      line-height: var(--global-typography-ui-body-active-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      color: var(--element-active-color);
    }

.wrapper.small-screen .small-screen-toggle-row {
      display: flex;
      align-items: center;
      padding: 0 var(--app-components-system-menu-padding-horizontal);
    }

:is(.wrapper.small-screen .small-screen-toggle-row) obc-toggle-switch {
        width: 100%;
      }

.wrapper.small-screen .small-screen-button-row {
      display: flex;
      align-items: center;
      padding: 0 var(--app-components-system-menu-padding-horizontal);
    }

:is(.wrapper.small-screen .small-screen-button-row) obc-button {
        flex-grow: 1;
      }

.wrapper.small-screen .small-screen-divider {
      width: 100%;
      height: 1px;
      background: var(--border-divider-color);
      flex-shrink: 0;
    }

.wrapper.small-screen .small-screen-options {
      flex: 1;
      overflow: hidden;
    }

.wrapper.small-screen .small-screen-options-content {
      padding: var(--app-components-system-menu-padding-vertical)
        var(--app-components-system-menu-margin-horizontal)
        var(--app-components-system-menu-padding-vertical)
        var(--app-components-system-menu-margin-horizontal);
    }

:is(.wrapper.small-screen .small-screen-options-content) obc-radio {
        width: 100%;
      }

.wrapper.small-screen obc-scrollbar[overflowing] .small-screen-options-content {
      padding-right: 0;
    }

.wrapper.small-screen .menu-bar {
      display: flex;
      align-items: center;
      width: 100%;
      min-height: var(--menu-navigation-components-tab-item-touch-target-size);
      flex-shrink: 0;
      border-top: 1px solid var(--border-divider-color);
      background: var(--container-section-color);
    }

:is(:is(.wrapper.small-screen .menu-bar) button) {
    border-color: var(--flat-enabled-border-color);
    background-color: var(--flat-enabled-background-color);
    border-width: 1px;
    border-style: solid;
    cursor: pointer;
    --base-border-color: var(--flat-enabled-border-color);
    --base-background-color: var(--flat-enabled-background-color);
}

:is(:is(.wrapper.small-screen .menu-bar) button):focus {
    outline: none;
}

.activated:is(:is(.wrapper.small-screen .menu-bar) button) {
    border-color: var(--flat-activated-border-color);
    background-color: var(--flat-activated-background-color);
    --base-border-color: var(--flat-activated-border-color);
    --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

:is(:is(.wrapper.small-screen .menu-bar) button):hover {
        border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
        background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
    }
}

:is(:is(.wrapper.small-screen .menu-bar) button):active {
    border-color: var(--flat-pressed-border-color);
    background-color: var(--flat-pressed-background-color);
}

:is(:is(.wrapper.small-screen .menu-bar) button):focus-visible {
    outline-color: var(--border-focus-color);
    outline-width: var(--global-size-spacing-border-weight-focusframe);
    outline-style: solid;
    border-color: var(--container-global-color);
    z-index: 1;
}

:is(:is(.wrapper.small-screen .menu-bar) button):disabled {
    border-color: var(--flat-disabled-border-color);
    background-color: var(--flat-disabled-background-color);
    cursor: not-allowed;
    color: var(--on-flat-disabled-color) !important;
}

.disabled:is(:is(.wrapper.small-screen .menu-bar) button) {
    border-color: var(--flat-disabled-border-color);
    background-color: var(--flat-disabled-background-color);
    cursor: not-allowed;
    color: var(--on-flat-disabled-color) !important;
}

:is(.wrapper.small-screen .menu-bar) button {
        appearance: none;
        border: none;
        border-left: 1px solid transparent;
        border-right: 1px solid transparent;
        background: transparent;
        flex: 1;
        height: 100%;
        min-height: var(
          --menu-navigation-components-tab-item-touch-target-size
        );
        min-width: var(--menu-navigation-components-tab-item-touch-target-size);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--element-neutral-color);
        cursor: pointer;
        padding: 0 var(--menu-navigation-components-tab-item-padding-horizontal);
      }

.active:is(:is(.wrapper.small-screen .menu-bar) button) {
          background: var(--container-global-color);
          border-left-color: var(--border-divider-color);
          border-right-color: var(--border-divider-color);
          color: var(--instrument-enhanced-secondary-color);
        }

:is(:is(.wrapper.small-screen .menu-bar) button) .tab-icon {
          width: var(--menu-navigation-components-tab-item-icon-size);
          height: var(--menu-navigation-components-tab-item-icon-size);
        }

.content-item-icon {
  min-width: var(--ui-components-icon-button-touch-target-size);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--instrument-enhanced-secondary-color);
}

.content-item-icon  > * {
    color: inherit;
  }

.content-item-icon.is-muted {
  color: var(--element-neutral-color);
}

.sub-container {
  display: flex;
  padding: var(--app-components-system-menu-padding-vertical)
    var(--app-components-system-menu-margin-horizontal);
  flex-direction: column;
  align-items: flex-start;
  gap: var(--app-components-system-menu-spacing);
  width: 100%;
}

.sub-container:not(:last-child) {
    border-bottom: 1px solid var(--border-divider-color);
  }

.sub-container.sub-container-title {
    border-bottom: none;
    padding: var(--app-components-system-menu-margin-vertical)
      var(--app-components-system-menu-margin-horizontal)
      var(--app-components-system-menu-padding-vertical)
      var(--app-components-system-menu-margin-horizontal);
  }

.sub-container.sub-container-title .title2 {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-overline-font-weight);
      font-size: var(--global-typography-ui-overline-font-size);
      line-height: var(--global-typography-ui-overline-line-height);
      letter-spacing: var(--global-typography-ui-overline-letter-spacing);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      color: var(--element-neutral-color);
    }

.sub-container .row {
    display: flex;
    padding: 0 var(--app-components-system-menu-padding-horizontal);
    align-items: center;
    gap: var(--app-components-system-menu-spacing);
    width: 100%;
  }

.no-padding:is(.sub-container .row) {
      padding: 0;
    }

:is(.sub-container .row) obc-toggle-switch,:is(.sub-container .row) obc-button {
      flex-grow: 1;
      flex-basis: 0;
    }

.no-mute-button:is(.sub-container .row) {
      padding: calc(
          var(--app-components-system-menu-padding-vertical) +
            var(--ui-components-icon-button-padding-vertical)
        )
        var(--app-components-system-menu-padding-horizontal);
    }

.wifi-container:is(.sub-container .row) {
      display: grid;
      grid-template-columns: auto 1fr;
      column-gap: var(--app-components-system-menu-spacing-large);
      row-gap: 0;
      justify-content: flex-start;
      grid-template-areas:
        "icon name"
        "icon status";
    }

.wifi-container:is(.sub-container .row) .icon {
        grid-area: icon;
      }

.wifi-container:is(.sub-container .row) .wifi-name {
        grid-area: name;
        font-family: var(--global-typography-font-family);
        font-weight: var(--global-typography-ui-body-active-font-weight);
        font-size: var(--global-typography-ui-body-active-font-size);
        line-height: var(--global-typography-ui-body-active-line-height);
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      }

.wifi-container:is(.sub-container .row) .wifi-status {
        grid-area: status;
        font-family: var(--global-typography-font-family);
        font-weight: var(--global-typography-ui-label-font-weight);
        font-size: var(--global-typography-ui-label-font-size);
        line-height: var(--global-typography-ui-label-line-height);
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      }

.radio:is(.sub-container .row) {
      flex-direction: column;
      align-items: flex-start;
      gap: 0;
      padding-left: 0;
    }

.radio:is(.sub-container .row) obc-radio {
        width: 100%;
      }

.navigation-items:is(.sub-container .row) {
      flex-direction: column;
      align-items: stretch;
      gap: 0;
      padding: 0;
    }

:is(.sub-container .row) .icon {
      width: var(--app-components-dimming-menu-icon-size);
      height: var(--app-components-dimming-menu-icon-size);
      color: var(--instrument-enhanced-secondary-color);
    }

:is(.sub-container .row) obc-slider {
      flex-grow: 1;
    }

:is(.sub-container .row) .title {
      font-family: var(--global-typography-font-family);
      font-weight: var(
    --global-typography-instrument-value-large-font-weight-active
  );
      font-size: var(--global-typography-instrument-value-large-font-size);
      line-height: var(--global-typography-instrument-value-large-line-height);
      letter-spacing: var(
    --global-typography-instrument-value-large-letter-spacing
  );
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      display: flex;
      color: var(--element-active-color);
      align-items: baseline;
    }

:is(:is(.sub-container .row) .title) .unit {
        font-family: var(--global-typography-font-family);
        font-size: var(--global-typography-instrument-label-font-size);
        line-height: var(--global-typography-instrument-label-line-height);
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
        color: var(--element-neutral-color);
      }
`,p=function(e){return e.main=`main`,e.wifi=`wifi`,e.audio=`audio`,e.microphone=`microphone`,e.battery=`battery`,e}({}),m=function(e){return e.muteButton=`mute-button`,e.iconOnly=`icon-only`,e.hidden=`hidden`,e}({}),h=class extends r{constructor(...e){super(...e),this.softDismiss=!1,this.open=!1,this.softDismissController=new d(this),this.condensed=!1,this.showSettingsButton=!1,this.activeSubMenu=`main`,this.externalControl=!1,this.smallScreen=!1}get audioControlMode(){return this.audioState?.controlMode??`mute-button`}get microphoneControlMode(){return this.microphoneState?.controlMode??`mute-button`}renderAudioControl(){return!this.audioState||this.audioControlMode===`hidden`?a:this.audioControlMode===`icon-only`?e`<div
        class="content-item-icon ${this.audioState.muted?`is-muted`:``}"
        role="img"
        aria-label=${this.audioState.muted?n(`Audio muted`):n(`Audio on`)}
      >
        ${this.audioState.muted?e`<obi-sound-muted></obi-sound-muted>`:e`<obi-sound></obi-sound>`}
      </div>`:e`<obc-icon-check-button
      class="content-item-btn"
      .checked=${!this.audioState.muted}
      @icon-check-button-click=${this.handleAudioClick}
    >
      ${this.audioState.muted?e`<obi-sound-muted slot="icon"></obi-sound-muted>`:e`<obi-sound slot="icon"></obi-sound>`}
    </obc-icon-check-button>`}renderMicrophoneControl(t){return!this.microphoneState||this.microphoneControlMode===`hidden`?a:this.microphoneControlMode===`icon-only`?e`<div
        class="content-item-icon ${this.microphoneState.muted?`is-muted`:``}"
        role="img"
        aria-label=${this.microphoneState.muted?n(`Microphone muted`):n(`Microphone on`)}
      >
        ${this.microphoneState.muted?e`<obi-com-mic-muted-google></obi-com-mic-muted-google>`:e`<obi-com-microphone></obi-com-microphone>`}
      </div>`:e`<obc-icon-check-button
      class="content-item-btn"
      .checked=${!this.microphoneState.muted}
      ?externalControl=${t?.externalControl??!1}
      @icon-check-button-click=${this.handleMicrophoneClick}
    >
      ${this.microphoneState.muted?e`<obi-com-mic-muted-google
              slot="icon"
            ></obi-com-mic-muted-google>`:e`<obi-com-microphone slot="icon"></obi-com-microphone>`}
    </obc-icon-check-button>`}get effectiveSubMenu(){return this.smallScreen&&this.activeSubMenu===`main`?`wifi`:this.activeSubMenu}render(){if(this.smallScreen)return this.renderSmallScreen();let t;switch(this.activeSubMenu){case`main`:t=[this.renderWifi(),this.renderAudio(),this.renderMicrophone(),this.renderBattery(),this.renderSettingsButton()];break;case`wifi`:t=[this.renderSubMenuTitle(n(`Wi-Fi`)),this.renderWifiSubMenuHeader(),this.renderWifMenuOptions(),this.renderSettingsButton()];break;case`audio`:t=[this.renderSubMenuTitle(n(`Audio`)),this.renderAudioSubMenuHeader(),this.renderAudioSubMenuOptions(),this.renderSettingsButton()];break;case`microphone`:t=[this.renderSubMenuTitle(n(`Microphone`)),this.renderMicrophoneSubMenuHeader(),this.renderMicrophoneSubMenuOptions(),this.renderSettingsButton()];break;case`battery`:t=[this.renderSubMenuTitle(n(`Battery`)),this.renderBatterySubMenuHeader(),this.renderBatterySubMenuOptions(),this.renderSettingsButton()]}return e`<div class="wrapper ${this.condensed?`condensed`:``}">
      ${t}
    </div> `}dispatchClickEvent(e){this.dispatchEvent(new CustomEvent(e))}handleWifiClick(e){e.stopPropagation(),this.wifiState.enabled=e.detail.checked,this.dispatchEvent(new CustomEvent(`wifi-click`,{detail:{enabled:e.detail.checked}}))}handleAudioClick(e){e.stopPropagation(),this.audioState.muted=!e.detail.checked,this.dispatchEvent(new CustomEvent(`audio-click`,{detail:{muted:!e.detail.checked}}))}handleAudioVolumeChange(e){this.dispatchEvent(new CustomEvent(`audio-volume-change`,{detail:{volume:e.detail}}))}handleToSubMenuClick(e){this.externalControl||(this.activeSubMenu=e),this.dispatchClickEvent(`to-sub-menu-click`)}renderWifi(){if(!this.wifiState)return a;let t=this.wifiState.networks&&this.wifiState.networks.length>0,r=t?e`<button
          class="title-container"
          @click=${()=>this.handleToSubMenuClick(`wifi`)}
        >
          <div class="title">${n(`Wi-Fi`)}</div>
          <div class="icon-container">
            <obi-chevron-right-google class="icon"></obi-chevron-right-google>
          </div>
        </button>`:e`<div class="title-container">
          <div class="title">${n(`Wi-Fi`)}</div>
        </div>`;return e`<div class="group">
      ${this.condensed?a:r}
      <div class="content-container">
        <div class="action-container">
          <obc-icon-check-button
            class="content-item-btn"
            .checked=${!!this.wifiState.enabled}
            @icon-check-button-click=${this.handleWifiClick}
          >
            ${this.wifiState?.enabled?e`<obi-wifi2-google slot="icon"></obi-wifi2-google>`:e`<obi-wifi2-off-google
                    slot="icon"
                  ></obi-wifi2-off-google>`}
          </obc-icon-check-button>
          <div
            class="content-item-value ${this.wifiState.enabled?`enabled`:`disabled`}"
          >
            ${this.wifiState?.networkName}
          </div>
        </div>
        ${this.condensed&&t?e` <obc-icon-button
                .variant=${s.flat}
                aria-label=${n(`Wi-Fi settings`)}
                @click=${()=>this.handleToSubMenuClick(`wifi`)}
              >
                <obi-chevron-right-google></obi-chevron-right-google>
              </obc-icon-button>`:a}
      </div>
    </div>`}renderAudio(){if(!this.audioState)return a;let t=this.audioState.outputs&&this.audioState.outputs.length>0,r=t?e`<button
          class="title-container"
          @click=${()=>this.handleToSubMenuClick(`audio`)}
        >
          <div class="title">${n(`Audio`)}</div>
          <div class="icon-container">
            <obi-chevron-right-google class="icon"></obi-chevron-right-google>
          </div>
        </button>`:e`<div class="title-container">
          <div class="title">${n(`Audio`)}</div>
        </div>`;return e`<div class="group">
      ${this.condensed?a:r}
      <div class="content-container">
        <div
          class="action-container ${this.audioControlMode===`hidden`?`control-hidden`:``}"
        >
          ${this.renderAudioControl()}
          <obc-slider
            class="content-item-slider"
            .value=${this.audioState.volume}
            @value=${this.handleAudioVolumeChange}
          ></obc-slider>
        </div>
        ${this.condensed&&t?e` <obc-icon-button
                .variant=${s.flat}
                aria-label=${n(`Audio settings`)}
                @click=${()=>this.handleToSubMenuClick(`audio`)}
              >
                <obi-chevron-right-google></obi-chevron-right-google>
              </obc-icon-button>`:a}
      </div>
    </div>`}renderMicrophone(){if(!this.microphoneState)return a;let t=this.microphoneState.inputs&&this.microphoneState.inputs.length>0,r=this.microphoneState.pushToTalk!==void 0,i=t||r,o=i?e`<button
          class="title-container"
          @click=${()=>this.handleToSubMenuClick(`microphone`)}
        >
          <div class="title">${n(`Microphone`)}</div>
          <div class="icon-container">
            <obi-chevron-right-google class="icon"></obi-chevron-right-google>
          </div>
        </button>`:e`<div class="title-container">
          <div class="title">${n(`Microphone`)}</div>
        </div>`;return e`<div class="group">
      ${this.condensed?a:o}
      <div class="content-container">
        <div
          class="action-container ${this.microphoneControlMode===`hidden`?`control-hidden`:``}"
        >
          ${this.renderMicrophoneControl()}
          <div class="content-item-value">
            <obc-audio-output
              .volume=${this.microphoneState.currentLevel/100*8}
            ></obc-audio-output>
          </div>
        </div>
        ${this.condensed&&i?e` <obc-icon-button
                .variant=${s.flat}
                aria-label=${n(`Microphone settings`)}
                @click=${()=>this.handleToSubMenuClick(`microphone`)}
              >
                <obi-chevron-right-google></obi-chevron-right-google>
              </obc-icon-button>`:a}
      </div>
    </div>`}renderBattery(){if(!this.batteryState)return a;let t=this.batteryState.modes&&this.batteryState.modes.length>0,r=this.batteryState.hasUsageButton,i=this.batteryState.batterySavingMode!==void 0,o=t||r||i,c=o?e`<button
          class="title-container"
          @click=${()=>this.handleToSubMenuClick(`battery`)}
        >
          <div class="title">${n(`Battery`)}</div>
          <div class="icon-container">
            <obi-chevron-right-google class="icon"></obi-chevron-right-google>
          </div>
        </button>`:e`<div class="title-container">
          <div class="title">${n(`Battery`)}</div>
        </div>`,l=this.batteryState.charging?n(`Charging`):this.batteryState.poweredNotCharging?n(`Powered & not charging`):n(`On battery`);return e`<div class="group">
      ${this.condensed?a:c}
      <div class="content-container battery-container">
        <div class="action-container">
          <div class="battery">
            <obc-battery-icon
              .level=${this.batteryState.level}
              .charging=${this.batteryState.charging}
              .poweredNotCharging=${this.batteryState.poweredNotCharging??!1}
              .notification=${this.batteryState.notification??!1}
            ></obc-battery-icon>
            <div class="percentage">${this.batteryState.level}%</div>
            <div class="status">
              <slot name="battery-status">${l}</slot>
            </div>
          </div>
        </div>
        ${this.condensed&&o?e` <obc-icon-button
                .variant=${s.flat}
                aria-label=${n(`Battery settings`)}
                @click=${()=>this.handleToSubMenuClick(`battery`)}
              >
                <obi-chevron-right-google></obi-chevron-right-google>
              </obc-icon-button>`:a}
      </div>
    </div>`}renderSettingsButton(){return this.showSettingsButton?e`<div class="group">
      <button
        class="title-container settings"
        @click=${()=>this.dispatchClickEvent(`settings-click`)}
      >
        <div class="icon-container">
          <obi-settings-iec class="icon"></obi-settings-iec>
        </div>
        <div class="title">${n(`Settings`)}</div>
      </button>
    </div>`:a}renderSubMenuTitle(t){return e`
      <div class="title-container sub-menu-title">
        <obc-icon-button
          .variant=${s.normal}
          aria-label=${n(`Back`)}
          @click=${()=>this.handleToSubMenuClick(`main`)}
        >
          <obi-chevron-left-google></obi-chevron-left-google>
        </obc-icon-button>
        <div class="title">${t}</div>
      </div>
    `}renderWifiSubMenuHeader(){return e` <div class="sub-container">
      <div class="row wifi-container">
        <obi-wifi2-google class="icon large"></obi-wifi2-google>
        <div class="title wifi-name">${this.wifiState?.networkName}</div>
        <div class="wifi-status">${this.wifiState?.status}</div>
      </div>
      <div class="row">
        <obc-button
          @click=${()=>this.dispatchClickEvent(`wifi-options-click`)}
          fullWidth
          >${n(`Options`)}</obc-button
        >
        ${this.wifiState?.connected?e`<obc-button
                @click=${()=>this.dispatchClickEvent(`wifi-disconnect-click`)}
                fullWidth
                >${n(`Disconnect`)}</obc-button
              >`:a}
      </div>
    </div>`}renderAudioSubMenuHeader(){return e` <div class="sub-container">
      <div class="row">
        ${this.audioState?.muted?e`<obi-sound-muted class="icon large off"></obi-sound-muted>`:e`<obi-sound class="icon large"></obi-sound>`}
        <div class="title">
          ${this.audioState?.volume}
          <div class="unit">%</div>
        </div>
      </div>
      <div class="row">
        ${this.renderAudioControl()}
        <obc-slider
          class="content-item-slider"
          .value=${this.audioState?.volume??0}
          @value=${this.handleAudioVolumeChange}
        ></obc-slider>
      </div>
    </div>`}handleMicrophoneClick(e){e.stopPropagation(),this.microphoneState.muted=!e.detail.checked,this.dispatchEvent(new CustomEvent(`microphone-click`,{detail:{muted:!e.detail.checked}}))}handlePushToTalkClick(e){this.dispatchEvent(new CustomEvent(`push-to-talk-change`,{detail:{pushToTalk:e.target.checked}}))}handleBatterySavingModeClick(e){this.dispatchEvent(new CustomEvent(`battery-saving-mode-change`,{detail:{batterySavingMode:e.detail.checked}}))}renderMicrophoneSubMenuHeader(){let t=this.microphoneControlMode===`icon-only`||this.microphoneControlMode===`hidden`;return e` <div class="sub-container">
      <div class="row">
        ${this.microphoneState?.muted?e`<obi-com-mic-muted-google
                class="icon large"
              ></obi-com-mic-muted-google>`:e`<obi-com-microphone class="icon large"></obi-com-microphone>`}
        <div class="title">
          ${this.microphoneState?.currentLevel}
          <div class="unit">dB</div>
        </div>
      </div>
      <div class="row ${t?`no-mute-button`:``}">
        ${this.renderMicrophoneControl({externalControl:!0})}
        <obc-audio-output
          .volume=${(this.microphoneState?.currentLevel??0)/100*8}
        ></obc-audio-output>
      </div>
      ${this.microphoneState?.pushToTalk===void 0?a:e`<div class="row no-padding">
              <obc-toggle-switch
                .checked=${this.microphoneState?.pushToTalk}
                @input=${this.handlePushToTalkClick}
                label=${n(`Push to talk`)}
              ></obc-toggle-switch>
            </div>`}
    </div>`}handleBatteryUsageClick(){this.dispatchEvent(new CustomEvent(`battery-usage-click`,{detail:{usage:!0}}))}renderBatterySubMenuHeader(){return this.batteryState?e` <div class="sub-container">
      <div class="row">
        <obc-battery-icon
          class="icon large"
          .level=${this.batteryState.level}
          .charging=${this.batteryState.charging}
          .poweredNotCharging=${this.batteryState.poweredNotCharging??!1}
          .notification=${this.batteryState.notification??!1}
        ></obc-battery-icon>
        <div class="title">
          ${this.batteryState.level}
          <div class="unit">%</div>
        </div>
      </div>
      <div class="row">
        <obc-button @click=${this.handleBatteryUsageClick} fullWidth>
          ${n(`Usage`)}
        </obc-button>
      </div>
      ${this.batteryState.batterySavingMode===void 0?a:e`<div class="row no-padding">
              <obc-toggle-switch
                .checked=${this.batteryState.batterySavingMode}
                @toggle-switch-click=${this.handleBatterySavingModeClick}
                label=${n(`Battery saving mode`)}
              ></obc-toggle-switch>
            </div>`}
    </div>`:a}handleWifiNetworkClick(e){this.dispatchEvent(new CustomEvent(`wifi-network-change`,{detail:{network:e}}))}renderWifMenuOptions(){return this.wifiState?.networks?.length===0?a:e`
      <div class="sub-container sub-container-title">
        <div class="row title2">${n(`Wi-Fi`)}</div>
      </div>
      <div class="sub-container">
        <div class="row navigation-items">
          ${this.wifiState?.networks?.map(t=>e`
              <obc-navigation-item
                .label=${t.name}
                .checked=${t.name===this.wifiState?.networkName}
                @click=${()=>this.handleWifiNetworkClick(t.name)}
                hasIcon
              >
                <obi-wifi2-google slot="icon"></obi-wifi2-google>
              </obc-navigation-item>
            `)}
          <obc-accordion-item title=${n(`Other networks`)}>
            <div slot="expanded-content">
              ${this.wifiState?.otherNetworks?.map(t=>e`
                  <obc-navigation-item
                    .label=${t.name}
                    .checked=${t.name===this.wifiState?.networkName}
                    @click=${()=>this.handleWifiNetworkClick(t.name)}
                    hasIcon
                  >
                    <obi-wifi2-google slot="icon"></obi-wifi2-google>
                  </obc-navigation-item>
                `)}
            </div>
          </obc-accordion-item>
        </div>
      </div>
    `}handleAudioOutputClick(e){this.dispatchEvent(new CustomEvent(`audio-output-change`,{detail:{output:e}}))}handleMicrophoneInputClick(e){this.dispatchEvent(new CustomEvent(`microphone-input-change`,{detail:{input:e}}))}handleBatteryModeClick(e){this.dispatchEvent(new CustomEvent(`battery-mode-change`,{detail:{mode:e}}))}renderAudioSubMenuOptions(){return this.renderSubMenuOptions(n(`Output`),this.audioState?.outputs??[],this.audioState?.selectedOutput??``,e=>this.handleAudioOutputClick(e))}renderMicrophoneSubMenuOptions(){return this.renderSubMenuOptions(n(`Input`),this.microphoneState?.inputs??[],this.microphoneState?.selectedInput??``,e=>this.handleMicrophoneInputClick(e))}renderBatterySubMenuOptions(){return this.renderSubMenuOptions(n(`Mode`),this.batteryState?.modes??[],this.batteryState?.selectedMode??``,e=>this.handleBatteryModeClick(e))}renderSubMenuOptions(t,n,r,i){return n.length===0?a:e`
      <div class="sub-container sub-container-title">
        <div class="row title2">${t}</div>
      </div>
      <div class="sub-container">
        <div class="row radio">
          ${n.map(n=>e`
              <obc-radio
                .name=${t}
                .label=${n.name}
                .checked=${n.name===r}
                @change=${()=>i(n.name)}
              ></obc-radio>
            `)}
        </div>
      </div>
    `}renderSmallScreen(){let t=this.effectiveSubMenu,n=a;switch(t){case`wifi`:n=this.renderSmallScreenWifi();break;case`audio`:n=this.renderSmallScreenAudio();break;case`microphone`:n=this.renderSmallScreenMicrophone();break;case`battery`:n=this.renderSmallScreenBattery()}return e`<div class="wrapper small-screen">
      <div class="small-screen-content">${n}</div>
      ${this.renderMenuBar(t)}
    </div>`}handleSmallScreenWifiToggle(e){let t=e.target.checked;this.dispatchEvent(new CustomEvent(`wifi-click`,{detail:{enabled:t}}))}renderSmallScreenWifi(){return this.wifiState?e`
      <div class="small-screen-header">
        <div class="small-screen-title-row">
          <span>${n(`Wi-Fi`)}</span>
          <obc-toggle-switch
            .checked=${this.wifiState.enabled}
            @input=${this.handleSmallScreenWifiToggle}
          ></obc-toggle-switch>
        </div>
      </div>
      <div class="small-screen-divider"></div>
      <obc-scrollbar class="small-screen-options">
        <div class="small-screen-options-content">
          ${this.wifiState.networks?.map(t=>e`
              <obc-navigation-item
                .label=${t.name}
                .checked=${t.name===this.wifiState?.networkName}
                @click=${()=>this.handleWifiNetworkClick(t.name)}
                hasIcon
              >
                <obi-wifi2-google slot="icon"></obi-wifi2-google>
              </obc-navigation-item>
            `)}
        </div>
      </obc-scrollbar>
    `:a}renderSmallScreenAudio(){return this.audioState?e`
      <div class="small-screen-header">
        <div class="small-screen-title-row">
          <span>${n(`Audio`)}</span>
        </div>
        <div class="small-screen-controls-row">
          ${this.renderAudioControl()}
          <div class="small-screen-slider-container">
            <obc-slider
              class="small-screen-slider"
              .value=${this.audioState.volume}
              @value=${this.handleAudioVolumeChange}
            ></obc-slider>
            <span class="small-screen-volume-label"
              >${this.audioState.volume}%</span
            >
          </div>
        </div>
      </div>
      <div class="small-screen-divider"></div>
      <obc-scrollbar class="small-screen-options">
        <div class="small-screen-options-content">
          ${(this.audioState.outputs??[]).map(t=>e`
              <obc-radio
                name="output"
                .label=${t.name}
                .checked=${t.name===this.audioState?.selectedOutput}
                @change=${()=>this.handleAudioOutputClick(t.name)}
              ></obc-radio>
            `)}
        </div>
      </obc-scrollbar>
    `:a}renderSmallScreenMicrophone(){if(!this.microphoneState)return a;let t=this.microphoneControlMode===`icon-only`||this.microphoneControlMode===`hidden`;return e`
      <div class="small-screen-header">
        <div class="small-screen-title-row">
          <span>${n(`Microphone`)}</span>
        </div>
        <div
          class="small-screen-controls-row ${t?`no-mute-button`:``}"
        >
          ${this.renderMicrophoneControl()}
          <obc-audio-output
            class="small-screen-audio-output"
            .volume=${this.microphoneState.currentLevel/100*8}
          ></obc-audio-output>
        </div>
        ${this.microphoneState.pushToTalk===void 0?a:e`<div class="small-screen-toggle-row">
                <obc-toggle-switch
                  .checked=${this.microphoneState.pushToTalk}
                  @input=${this.handlePushToTalkClick}
                  label=${n(`Push to talk`)}
                ></obc-toggle-switch>
              </div>`}
      </div>
      <div class="small-screen-divider"></div>
      <obc-scrollbar class="small-screen-options">
        <div class="small-screen-options-content">
          ${(this.microphoneState.inputs??[]).map(t=>e`
              <obc-radio
                name="input"
                .label=${t.name}
                .checked=${t.name===this.microphoneState?.selectedInput}
                @change=${()=>this.handleMicrophoneInputClick(t.name)}
              ></obc-radio>
            `)}
        </div>
      </obc-scrollbar>
    `}renderSmallScreenBattery(){return this.batteryState?e`
      <div class="small-screen-header">
        <div class="small-screen-title-row">
          <span>${n(`Battery`)}</span>
          <div class="small-screen-battery-info">
            <obc-battery-icon
              .level=${this.batteryState.level}
              .charging=${this.batteryState.charging}
              .poweredNotCharging=${this.batteryState.poweredNotCharging??!1}
              .notification=${this.batteryState.notification??!1}
            ></obc-battery-icon>
            <span class="small-screen-battery-level"
              >${this.batteryState.level}%</span
            >
          </div>
        </div>
        ${this.batteryState.hasUsageButton?e`<div class="small-screen-button-row">
                <obc-button @click=${this.handleBatteryUsageClick} fullWidth>
                  ${n(`Usage`)}
                </obc-button>
              </div>`:a}
        ${this.batteryState.batterySavingMode===void 0?a:e`<div class="small-screen-toggle-row">
                <obc-toggle-switch
                  .checked=${this.batteryState.batterySavingMode}
                  @toggle-switch-click=${this.handleBatterySavingModeClick}
                  label=${n(`Battery saving mode`)}
                ></obc-toggle-switch>
              </div>`}
      </div>
      <div class="small-screen-divider"></div>
      <obc-scrollbar class="small-screen-options">
        <div class="small-screen-options-content">
          ${(this.batteryState.modes??[]).map(t=>e`
              <obc-radio
                name="mode"
                .label=${t.name}
                .checked=${t.name===this.batteryState?.selectedMode}
                @change=${()=>this.handleBatteryModeClick(t.name)}
              ></obc-radio>
            `)}
        </div>
      </obc-scrollbar>
    `:a}renderMenuBarButton(t,n,r,i){return e`<button
      class=${n===t?`active`:``}
      title=${r}
      @click=${()=>this.handleToSubMenuClick(t)}
    >
      ${i}
    </button>`}renderMenuBar(t){return e`
      <div class="menu-bar">
        ${this.wifiState?this.renderMenuBarButton(`wifi`,t,n(`Wi-Fi`),e`<obi-wifi2-google class="tab-icon"></obi-wifi2-google>`):a}
        ${this.audioState?this.renderMenuBarButton(`audio`,t,n(`Audio`),e`<obi-sound class="tab-icon"></obi-sound>`):a}
        ${this.microphoneState?this.renderMenuBarButton(`microphone`,t,n(`Microphone`),e`<obi-com-microphone class="tab-icon"></obi-com-microphone>`):a}
        ${this.batteryState?this.renderMenuBarButton(`battery`,t,n(`Battery`),e`<obc-battery-icon
                  class="tab-icon"
                  .level=${this.batteryState.level}
                  .charging=${this.batteryState.charging}
                  .poweredNotCharging=${this.batteryState.poweredNotCharging??!1}
                  .notification=${this.batteryState.notification??!1}
                ></obc-battery-icon>`):a}
      </div>
    `}static{this.styles=c(f)}};l([i({type:Boolean})],h.prototype,`softDismiss`,void 0),l([i({type:Boolean})],h.prototype,`open`,void 0),l([i({attribute:!1})],h.prototype,`wifiState`,void 0),l([i({attribute:!1})],h.prototype,`audioState`,void 0),l([i({attribute:!1})],h.prototype,`microphoneState`,void 0),l([i({attribute:!1})],h.prototype,`batteryState`,void 0),l([i({type:Boolean})],h.prototype,`condensed`,void 0),l([i({type:Boolean})],h.prototype,`showSettingsButton`,void 0),l([i({type:String})],h.prototype,`activeSubMenu`,void 0),l([i({type:Boolean})],h.prototype,`externalControl`,void 0),l([i({type:Boolean})],h.prototype,`smallScreen`,void 0),h=l([o(`obc-system-menu`),t()],h);export{h as ObcSystemMenu,m as SystemMenuControlMode,p as SystemSubMenu};