import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ii as a,ni as o,ri as s,ti as c}from"./index-ChT0uVmO.js";var l=c`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;

  --toggle-button-icon-color: var(
    --on-flat-neutral-color,
    hsla(0, 0%, 0%, 0.55)
  );
  --toggle-button-label-color: var(--on-flat-active-color);
}

.wrapper {
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  position: relative;
  width: 100%;
  min-width: var(
    --ui-components-toggle-button-toggle-button-item-touch-target-size
  );
  min-height: var(
    --ui-components-toggle-button-toggle-button-item-touch-target-size
  );
  border: none;
  padding: 0;
  margin: 0;
  background: transparent;
  appearance: none;
  user-select: none;
}

.wrapper {
  cursor: pointer;
}

.wrapper:focus {
  outline: none;
}

.wrapper .visible-wrapper {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper.activated .visible-wrapper {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper:active .visible-wrapper {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper:disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper:disabled {
  cursor: not-allowed;
}

.wrapper.disabled {
  cursor: not-allowed;
}

.wrapper.selected .label {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-active-font-weight);
    font-size: var(--global-typography-ui-body-active-font-size);
    line-height: var(--global-typography-ui-body-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }

.wrapper.label-under .visible-wrapper {
      display: flex;
      min-height: var(
        --ui-components-toggle-button-icon-toggle-button-vertical-item-min-size
      );
      padding: var(
          --ui-components-toggle-button-icon-toggle-button-vertical-item-padding-vertical,
          8px
        )
        0px;
    }

.wrapper.label-under .icon-label-container {
      display: flex;
      padding: 0;
      min-height: var(
        --ui-components-toggle-button-icon-toggle-button-vertical-item-min-size
      );
      flex-direction: column;
      justify-content: center;
      align-items: center;
      align-self: stretch;
      background: var(--flat-enabled-background-color);
    }

.wrapper.label-under .label {
      display: flex;
      min-width: var(
        --ui-components-toggle-button-icon-toggle-button-vertical-item-label-container-width-min
      );
      justify-content: center;
      align-items: flex-start;
      padding: 0;
    }

.wrapper .visible-wrapper {
    box-sizing: border-box;
    display: flex;
    justify-content: center;
    align-items: center;
    align-self: stretch;
    flex: 1 0 0;
    padding: 0px var(--ui-components-check-button-padding-horizontal);
    border-radius: var(
      --ui-components-toggle-button-toggle-button-item-border-radius
    );
    border: 1px solid var(--flat-enabled-border-color);
    background: var(--flat-enabled-background-color);
  }

.wrapper .icon-label-container {
    display: flex;
    padding: 0px var(--ui-components-check-button-padding-horizontal);
    align-items: center;
  }

.wrapper .icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--ui-components-toggle-button-toggle-button-item-icon-size);
    height: var(--ui-components-toggle-button-toggle-button-item-icon-size);
    color: var(--toggle-button-icon-color);
  }

.wrapper .label {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    display: flex;
    align-items: center;
    white-space: nowrap;
    padding: 0px
      var(--ui-components-toggle-button-toggle-button-item-label-spacing);
    color: var(--toggle-button-label-color);
  }

:is(.wrapper.selected.type-regular .visible-wrapper) {
  border-color: var(--selected-enabled-border-color);
  background-color: var(--selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--selected-enabled-border-color);
  --base-background-color: var(--selected-enabled-background-color);
}

:is(.wrapper.selected.type-regular .visible-wrapper):focus {
  outline: none;
}

.activated:is(.wrapper.selected.type-regular .visible-wrapper) {
  border-color: var(--selected-activated-border-color);
  background-color: var(--selected-activated-background-color);
  --base-border-color: var(--selected-activated-border-color);
  --base-background-color: var(--selected-activated-background-color);
}

@media (hover:hover) {

:is(.wrapper.selected.type-regular .visible-wrapper):hover {
    border-color: color-mix(in srgb, var(--selected-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--selected-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

:is(.wrapper.selected.type-regular .visible-wrapper):active {
  border-color: var(--selected-pressed-border-color);
  background-color: var(--selected-pressed-background-color);
}

:is(.wrapper.selected.type-regular .visible-wrapper):focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

:is(.wrapper.selected.type-regular .visible-wrapper):disabled {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-selected-disabled-color) !important;
}

.disabled:is(.wrapper.selected.type-regular .visible-wrapper) {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-selected-disabled-color) !important;
}

.wrapper.selected.type-regular .visible-wrapper {
  --toggle-button-icon-color: var(--on-selected-active-color, #ffffff);
  --toggle-button-label-color: var(--on-selected-active-color, #ffffff);
}

:is(.wrapper.selected.type-flat .visible-wrapper) {
  border-color: var(--amplified-enabled-border-color);
  background-color: var(--amplified-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--amplified-enabled-border-color);
  --base-background-color: var(--amplified-enabled-background-color);
}

:is(.wrapper.selected.type-flat .visible-wrapper):focus {
  outline: none;
}

.activated:is(.wrapper.selected.type-flat .visible-wrapper) {
  border-color: var(--amplified-activated-border-color);
  background-color: var(--amplified-activated-background-color);
  --base-border-color: var(--amplified-activated-border-color);
  --base-background-color: var(--amplified-activated-background-color);
}

@media (hover:hover) {

:is(.wrapper.selected.type-flat .visible-wrapper):hover {
    border-color: color-mix(in srgb, var(--amplified-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--amplified-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

:is(.wrapper.selected.type-flat .visible-wrapper):active {
  border-color: var(--amplified-pressed-border-color);
  background-color: var(--amplified-pressed-background-color);
}

:is(.wrapper.selected.type-flat .visible-wrapper):focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

:is(.wrapper.selected.type-flat .visible-wrapper):disabled {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-amplified-disabled-color) !important;
}

.disabled:is(.wrapper.selected.type-flat .visible-wrapper) {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-amplified-disabled-color) !important;
}

.wrapper.selected.type-flat .visible-wrapper {
  --toggle-button-icon-color: var(--on-amplified-active-color);
  --toggle-button-label-color: var(--on-amplified-active-color);
}

:is(.wrapper.selected.type-normal .visible-wrapper) {
  border-color: var(--normal-enabled-border-color);
  background-color: var(--normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--normal-enabled-border-color);
  --base-background-color: var(--normal-enabled-background-color);
}

:is(.wrapper.selected.type-normal .visible-wrapper):focus {
  outline: none;
}

.activated:is(.wrapper.selected.type-normal .visible-wrapper) {
  border-color: var(--normal-activated-border-color);
  background-color: var(--normal-activated-background-color);
  --base-border-color: var(--normal-activated-border-color);
  --base-background-color: var(--normal-activated-background-color);
}

@media (hover:hover) {

:is(.wrapper.selected.type-normal .visible-wrapper):hover {
    border-color: color-mix(in srgb, var(--normal-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--normal-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

:is(.wrapper.selected.type-normal .visible-wrapper):active {
  border-color: var(--normal-pressed-border-color);
  background-color: var(--normal-pressed-background-color);
}

:is(.wrapper.selected.type-normal .visible-wrapper):focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

:is(.wrapper.selected.type-normal .visible-wrapper):disabled {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.disabled:is(.wrapper.selected.type-normal .visible-wrapper) {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.wrapper.selected.type-normal .visible-wrapper {
  --toggle-button-icon-color: var(--on-normal-neutral-color);
  --toggle-button-label-color: var(--on-normal-active-color);
}

.wrapper.disabled,
.wrapper.disabled .visible-wrapper {
  --toggle-button-icon-color: var(--on-flat-disabled-color);
  --toggle-button-label-color: var(--on-flat-disabled-color);
  cursor: not-allowed;
}

.wrapper.label-inline:not(.has-icon) .icon {
  display: none;
}

.bottom-divider {
  display: flex;
  position: absolute;
  bottom: 0px;
  left: var(
    --ui-components-toggle-button-toggle-button-item-vertical-divider-container-padding,
    8px
  );
  right: var(
    --ui-components-toggle-button-toggle-button-item-vertical-divider-container-padding,
    8px
  );
  height: 1px;
  border-radius: 1px;
  background: var(--border-divider-color);
}

.wrapper:not(.disabled):active .bottom-divider {
  display: none;
}

.icon ::slotted(*) {
  width: 100%;
  height: 100%;
}

.wrapper.selected.type-regular.disabled .visible-wrapper {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
}

:is(.wrapper.selected.type-regular.disabled .visible-wrapper) .icon,:is(.wrapper.selected.type-regular.disabled .visible-wrapper) .label {
    color: var(--on-selected-disabled-color);
  }

.wrapper.selected.type-flat.disabled .visible-wrapper {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
}

:is(.wrapper.selected.type-flat.disabled .visible-wrapper) .icon,:is(.wrapper.selected.type-flat.disabled .visible-wrapper) .label {
    color: var(--on-amplified-disabled-color);
  }

.wrapper.selected.type-normal.disabled .visible-wrapper {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
}

:is(.wrapper.selected.type-normal.disabled .visible-wrapper) .icon,:is(.wrapper.selected.type-normal.disabled .visible-wrapper) .label {
    color: var(--on-normal-disabled-color);
  }
`,u=function(e){return e.flat=`flat`,e.regular=`regular`,e.normal=`normal`,e}({}),d=function(e){return e.inline=`inline`,e.under=`under`,e}({}),f=class extends n{constructor(...e){super(...e),this.value=``,this.selected=!1,this.type=`regular`,this.showDivider=!0,this.hasIcon=!1,this.label=``,this.disabled=!1,this.labelPlacement=`inline`,this._isGroupManaged=!1}connectedCallback(){super.connectedCallback(),this._isGroupManaged=this.closest(`obc-toggle-button-vertical-group`)!==null}onClick(e){this.disabled?e.preventDefault():(e.preventDefault(),this._isGroupManaged||(this.selected=!this.selected),this.selected||this.dispatchEvent(new CustomEvent(`selected`,{detail:{value:this.value},bubbles:!0,composed:!0})))}render(){let n=this.labelPlacement===`under`,r=this.label.trim().length>0,a=r?this.label:`\xA0`,o=t({wrapper:!0,selected:this.selected,"type-flat":this.type===`flat`,"type-regular":this.type===`regular`,"type-normal":this.type===`normal`,"label-under":n,"label-inline":!n,"has-icon":this.hasIcon,disabled:this.disabled});return e`
      <button
        class=${o}
        @click=${this.onClick}
        ?disabled=${this.disabled}
        aria-pressed=${this.selected}
        aria-disabled=${this.disabled}
      >
        <div class="visible-wrapper">
          <div class="icon-label-container">
            <div class="icon">
              ${n&&!this.hasIcon?i:this.hasIcon?e`<slot name="icon"></slot>`:i}
            </div>

            ${n?e`<div class="label">${a}</div>`:r?e`<div class="label">${this.label}</div>`:i}
          </div>

          ${this.selected?i:e`<div class="bottom-divider"></div>`}
        </div>
      </button>
    `}static{this.styles=o(l)}};s([r({type:String})],f.prototype,`value`,void 0),s([r({type:Boolean,reflect:!0})],f.prototype,`selected`,void 0),s([r({type:String})],f.prototype,`type`,void 0),s([r({type:Boolean,reflect:!0})],f.prototype,`showDivider`,void 0),s([r({type:Boolean})],f.prototype,`hasIcon`,void 0),s([r({type:String})],f.prototype,`label`,void 0),s([r({type:Boolean,reflect:!0})],f.prototype,`disabled`,void 0),s([r({type:String})],f.prototype,`labelPlacement`,void 0),f=s([a(`obc-toggle-button-vertical-option`)],f);export{d as ObcToggleButtonLabelPlacement,f as ObcToggleButtonVerticalOption,u as ObcToggleButtonVerticalOptionType};