import{$r as e,Tr as t,Xr as n,Yr as r,ii as i,ni as a,ri as o,ti as s}from"./index-h7jRc6dQ.js";import"./icon-check-google-CsPGknzh.js";import"./icon-placeholder-CbjHmWtE.js";var c=s`* {
  -webkit-tap-highlight-color: transparent;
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
}

.wrapper.state-unchecked {
  cursor: pointer;
}

.wrapper.state-unchecked:focus {
  outline: none;
}

.wrapper.state-unchecked .chip-container {
  border-color: var(--indent-enabled-border-color);
  background-color: var(--indent-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--indent-enabled-border-color);
  --base-background-color: var(--indent-enabled-background-color);
}

.wrapper.state-unchecked.activated .chip-container {
  border-color: var(--indent-activated-border-color);
  background-color: var(--indent-activated-background-color);
  --base-border-color: var(--indent-activated-border-color);
  --base-background-color: var(--indent-activated-background-color);
}

@media (hover:hover) {

.wrapper.state-unchecked:hover .chip-container {
    border-color: color-mix(in srgb, var(--indent-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--indent-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.state-unchecked:active .chip-container {
  border-color: var(--indent-pressed-border-color);
  background-color: var(--indent-pressed-background-color);
}

.wrapper.state-unchecked:focus-visible .chip-container {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.state-unchecked:disabled .chip-container {
  border-color: var(--indent-disabled-border-color);
  background-color: var(--indent-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-indent-disabled-color) !important;
}

.wrapper.state-unchecked.disabled .chip-container {
  border-color: var(--indent-disabled-border-color);
  background-color: var(--indent-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-indent-disabled-color) !important;
}

.wrapper.state-unchecked:disabled {
  cursor: not-allowed;
}

.wrapper.state-unchecked.disabled {
  cursor: not-allowed;
}

.wrapper.state-unchecked {
  color: var(--on-indent-active-color);
}

.wrapper.state-unchecked .chip-icon-wrapper {
    color: var(--on-indent-neutral-color);
  }

.wrapper.state-checked {
  cursor: pointer;
}

.wrapper.state-checked:focus {
  outline: none;
}

.wrapper.state-checked .chip-container {
  border-color: var(--selected-enabled-border-color);
  background-color: var(--selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--selected-enabled-border-color);
  --base-background-color: var(--selected-enabled-background-color);
}

.wrapper.state-checked.activated .chip-container {
  border-color: var(--selected-activated-border-color);
  background-color: var(--selected-activated-background-color);
  --base-border-color: var(--selected-activated-border-color);
  --base-background-color: var(--selected-activated-background-color);
}

@media (hover:hover) {

.wrapper.state-checked:hover .chip-container {
    border-color: color-mix(in srgb, var(--selected-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--selected-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.state-checked:active .chip-container {
  border-color: var(--selected-pressed-border-color);
  background-color: var(--selected-pressed-background-color);
}

.wrapper.state-checked:focus-visible .chip-container {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.state-checked:disabled .chip-container {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-selected-disabled-color) !important;
}

.wrapper.state-checked.disabled .chip-container {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-selected-disabled-color) !important;
}

.wrapper.state-checked:disabled {
  cursor: not-allowed;
}

.wrapper.state-checked.disabled {
  cursor: not-allowed;
}

.wrapper.state-checked {
  color: var(--on-selected-active-color);
}

.chip-container {
  display: flex;
  height: var(--ui-components-chip-visual-target-size);
  padding: 0px var(--ui-components-chip-padding-horizontal);
  align-items: center;
  border-radius: var(--ui-components-chip-border-radius);
}

.wrapper.state-checked .chip-container {
  gap: var(--ui-components-chip-space-between);
}

/* LABEL STYLES */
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
`,l=function(e){return e.Unchecked=`unchecked`,e.Checked=`checked`,e}({}),u=class extends n{constructor(...e){super(...e),this.disabled=!1,this.label=`Label`,this.checked=!1,this.showIcon=!1}handleClick(){this.disabled||(this.checked=!this.checked,this.dispatchEvent(new CustomEvent(`chip-toggle`,{detail:{label:this.label,checked:this.checked}})))}renderLeadingIcon(){let t=[];return this.checked&&t.push(e`
        <div class="chip-icon-wrapper">
          <obi-check-google class="chip-icon"></obi-check-google>
        </div>
      `),this.showIcon&&t.push(e`
        <div class="chip-icon-wrapper">
          <slot></slot>
        </div>
      `),t}render(){return e`
      <button
        class=${t({wrapper:!0,"state-checked":this.checked,"state-unchecked":!this.checked,"status-enabled":!this.disabled})}
        @click=${this.handleClick}
        ?disabled=${this.disabled}
        aria-disabled=${this.disabled?`true`:`false`}
        aria-checked=${this.checked}
        aria-label=${this.label}
        role="checkbox"
      >
        <div class="chip-container">
          ${this.renderLeadingIcon()}
          <div class="chip-label-container">
            <span class="chip-label">${this.label}</span>
          </div>
        </div>
      </button>
    `}static{this.styles=a(c)}};o([r({type:Boolean})],u.prototype,`disabled`,void 0),o([r({type:String})],u.prototype,`label`,void 0),o([r({type:Boolean})],u.prototype,`checked`,void 0),o([r({type:Boolean})],u.prototype,`showIcon`,void 0),u=o([i(`obc-filter-chip`)],u);export{l as ChipState,u as ObcFilterChip};