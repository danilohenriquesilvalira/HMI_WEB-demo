import{$r as e,Tr as t,Xr as n,Yr as r,ii as i,ni as a,ri as o,ti as s}from"./index-BEPnIv44.js";var c=s`* {
-webkit-tap-highlight-color: transparent;
}

.wrapper {
cursor: pointer;
}

.wrapper:focus {
outline: none;
}

.wrapper .chip-container {
border-color: var(--amplified-enabled-border-color);
background-color: var(--amplified-enabled-background-color);
border-width: 1px;
border-style: solid;
cursor: pointer;
--base-border-color: var(--amplified-enabled-border-color);
--base-background-color: var(--amplified-enabled-background-color);
}

.wrapper.activated .chip-container {
border-color: var(--amplified-activated-border-color);
background-color: var(--amplified-activated-background-color);
--base-border-color: var(--amplified-activated-border-color);
--base-background-color: var(--amplified-activated-background-color);
}

@media (hover:hover) {

.wrapper:hover .chip-container {
border-color: color-mix(in srgb, var(--amplified-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
background-color: color-mix(in srgb, var(--amplified-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
}
}

.wrapper:active .chip-container {
border-color: var(--amplified-pressed-border-color);
background-color: var(--amplified-pressed-background-color);
}

.wrapper:focus-visible .chip-container {
outline-color: var(--border-focus-color);
outline-width: var(--global-size-spacing-border-weight-focusframe);
outline-style: solid;
border-color: var(--container-global-color);
z-index: 1;
}

.wrapper:disabled .chip-container {
border-color: var(--amplified-disabled-border-color);
background-color: var(--amplified-disabled-background-color);
cursor: not-allowed;
color: var(--on-amplified-disabled-color) !important;
}

.wrapper.disabled .chip-container {
border-color: var(--amplified-disabled-border-color);
background-color: var(--amplified-disabled-background-color);
cursor: not-allowed;
color: var(--on-amplified-disabled-color) !important;
}

.wrapper:disabled {
cursor: not-allowed;
}

.wrapper.disabled {
cursor: not-allowed;
}

.wrapper {
  appearance: none;
  user-select: none;
  background: none;
  padding: 0;
  margin: 0;
  display: inline-flex;
  height: var(--ui-components-chip-touch-target-size);
  align-items: center;
  flex-shrink: 0;
  border: none;
  background-color: transparent;
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-button-font-weight);
  font-size: var(--global-typography-ui-button-font-size);
  line-height: var(--global-typography-ui-button-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  font-feature-settings:
    "ss04" on,
    "liga" off,
    "clig" off;
  color: var(--on-amplified-active-color);
}

.wrapper:focus-visible .chip-container {
  background-color: var(--amplified-focused-background-color);
}

.chip-container {
  display: flex;
  height: var(--ui-components-chip-visual-target-size);
  padding: 0px var(--ui-components-chip-padding-horizontal);
  align-items: center;
  border-radius: var(--ui-components-chip-border-radius);
  border: 1px solid var(--amplified-enabled-border-color);
  background: var(--amplified-enabled-background-color);
  flex-shrink: 0;
}

.chip-label-container {
  display: flex;
  padding: 0px var(--ui-components-chip-label-spacing);
  justify-content: center;
  align-items: center;
}

/* ICON STYLES */
.chip-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--ui-components-chip-icon-size);
  height: var(--ui-components-chip-icon-size);
  flex-shrink: 0;
}

.chip-icon {
  width: 100%;
  height: 100%;
  flex-shrink: 0;
}

.chip-icon-wrapper ::slotted(*) {
  width: 100%;
  height: 100%;
  flex-shrink: 0;
}
`,l=class extends n{constructor(...e){super(...e),this.label=`Label`,this.disabled=!1,this.showIcon=!1}handleRemove(){this.disabled||this.dispatchEvent(new CustomEvent(`remove-chip`,{detail:{label:this.label},bubbles:!0,composed:!0}))}renderLeadingIcon(){return console.log(`renderLeadingIcon called, showIcon:`,this.showIcon),this.showIcon?e`
        <div class="chip-icon-wrapper">
          <slot></slot>
        </div>
      `:e``}render(){return console.log(`render called, showIcon:`,this.showIcon),e`
      <button
        class=${t({wrapper:!0,"status-enabled":!this.disabled})}
        @click=${this.handleRemove}
        ?disabled=${this.disabled}
        aria-label="Remove ${this.label}"
      >
        <div class="chip-container">
          ${this.renderLeadingIcon()}

          <div class="chip-label-container">
            <span class="chip-label">${this.label}</span>
          </div>

          <div class="chip-icon-wrapper">
            <obi-close-google class="chip-icon"></obi-close-google>
          </div>
        </div>
      </button>
    `}static{this.styles=a(c)}};o([r({type:String})],l.prototype,`label`,void 0),o([r({type:Boolean})],l.prototype,`disabled`,void 0),o([r({type:Boolean,reflect:!0})],l.prototype,`showIcon`,void 0),l=o([i(`obc-input-chip`)],l);export{l as ObcInputChip};