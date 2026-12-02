import{$r as e,Xr as t,Yr as n,ii as r,ni as i,ri as a,ti as o}from"./index-CmsU_36H.js";var s=o`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

.wrapper {
  padding: 0;
  user-select: none;
  background: transparent;
  height: var(--ui-components-button-touch-target-size);
  appearance: none;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;

  font-family: var(--global-typography-font-family);

  font-weight: var(--global-typography-ui-button-font-weight);

  font-size: var(--global-typography-ui-button-font-size);

  line-height: var(--global-typography-ui-button-line-height);

  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
}

.wrapper {
  cursor: pointer;
}

.wrapper:focus {
  outline: none;
}

.wrapper .visible-wrapper {
  border-color: var(--integration-normal-enabled-border-color);
  background-color: var(--integration-normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--integration-normal-enabled-border-color);
  --base-background-color: var(--integration-normal-enabled-background-color);
}

.wrapper.activated .visible-wrapper {
  border-color: var(--integration-normal-activated-border-color);
  background-color: var(--integration-normal-activated-background-color);
  --base-border-color: var(--integration-normal-activated-border-color);
  --base-background-color: var(--integration-normal-activated-background-color);
}

@media (hover:hover) {

.wrapper:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--integration-normal-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--integration-normal-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper:active .visible-wrapper {
  border-color: var(--integration-normal-pressed-border-color);
  background-color: var(--integration-normal-pressed-background-color);
}

.wrapper:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper:disabled .visible-wrapper {
  border-color: var(--integration-normal-disabled-border-color);
  background-color: var(--integration-normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-normal-disabled-color) !important;
}

.wrapper.disabled .visible-wrapper {
  border-color: var(--integration-normal-disabled-border-color);
  background-color: var(--integration-normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-normal-disabled-color) !important;
}

.wrapper:disabled {
  cursor: not-allowed;
}

.wrapper.disabled {
  cursor: not-allowed;
}

.wrapper {
  color: var(--integration-on-normal-neutral-color);
}

.wrapper .visible-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 40px;
    border-radius: 6px;
    padding: 0 8px;
  }

.wrapper .label {
    padding: 0 8px;
  }

.wrapper.selected {
  cursor: pointer;
}

.wrapper.selected:focus {
  outline: none;
}

.wrapper.selected .visible-wrapper {
  border-color: var(--integration-selected-enabled-border-color);
  background-color: var(--integration-selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--integration-selected-enabled-border-color);
  --base-background-color: var(--integration-selected-enabled-background-color);
}

.wrapper.selected.activated .visible-wrapper {
  border-color: var(--integration-selected-activated-border-color);
  background-color: var(--integration-selected-activated-background-color);
  --base-border-color: var(--integration-selected-activated-border-color);
  --base-background-color: var(--integration-selected-activated-background-color);
}

@media (hover:hover) {

.wrapper.selected:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--integration-selected-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--integration-selected-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.selected:active .visible-wrapper {
  border-color: var(--integration-selected-pressed-border-color);
  background-color: var(--integration-selected-pressed-background-color);
}

.wrapper.selected:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.selected:disabled .visible-wrapper {
  border-color: var(--integration-selected-disabled-border-color);
  background-color: var(--integration-selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-selected-disabled-color) !important;
}

.wrapper.selected.disabled .visible-wrapper {
  border-color: var(--integration-selected-disabled-border-color);
  background-color: var(--integration-selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-selected-disabled-color) !important;
}

.wrapper.selected:disabled {
  cursor: not-allowed;
}

.wrapper.selected.disabled {
  cursor: not-allowed;
}

.wrapper.selected {
    color: var(--integration-on-selected-active-color);
}
`,c=class extends t{constructor(...e){super(...e),this.selected=!1}render(){return e`
      <button class="wrapper ${this.selected?`selected`:``}">
        <div class="visible-wrapper">
          <div class="label"><slot></slot></div>
        </div>
      </button>
    `}static{this.styles=i(s)}};a([n({type:Boolean})],c.prototype,`selected`,void 0),c=a([r(`obc-integration-tabs`)],c);export{c as ObcIntegrationTabs};