import{$r as e,Kr as t,Tr as n,Xr as r,Yr as i,Zr as a,ii as o,ni as s,ri as c,ti as l}from"./index-BM83JqvP.js";import"./icon-drop-down-google-QyGGuyMy.js";var u=l`* {
  -webkit-tap-highlight-color: transparent;
}

.wrapper {
  position: relative;
  user-select: none;
  padding: 0;
  background: transparent;
  width: fit-content;
  height: var(--ui-components-button-touch-target-size);
  appearance: none;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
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
  color: var(--integration-on-normal-active-color);
}

.wrapper.full-width {
    width: 100%;
  }

.wrapper.full-width .visible-wrapper {
      width: 100%;
      justify-content: space-between;
    }

.wrapper .visible-wrapper {
    box-sizing: border-box;
    height: 40px;
    border-radius: var(--ui-components-button-border-radius-top-left)
      var(--ui-components-button-border-radius-top-right)
      var(--ui-components-button-border-radius-bottom-right)
      var(--ui-components-button-border-radius-bottom-left);
    display: flex;
    align-items: center;
    justify-content: center;
    padding-left: calc(var(--ui-components-button-padding-horizontal) * 2);
    padding-right: var(--ui-components-button-padding-horizontal);
  }

.wrapper .icon-container {
    display: flex;
    align-items: center;
    justify-content: center;
    height: var(--global-size-spacing-icon-icon-size-regular);
    width: var(--global-size-spacing-icon-icon-size-regular);
    color: var(--integration-on-normal-neutral-color);
  }

.wrapper .icon {
    height: var(--global-size-spacing-icon-icon-size-regular);
    width: var(--global-size-spacing-icon-icon-size-regular);
    color: var(--integration-on-normal-neutral-color);
  }

.wrapper.disabled .icon,.wrapper.disabled .icon-container,.wrapper.disabled .label {
    color: var(--integration-on-normal-disabled-color);
  }

.wrapper .label {
    padding-left: var(--ui-components-button-label-spacing);
    padding-right: var(--ui-components-button-label-spacing);
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
  }

.placeholder:is(.wrapper .label) {
      color: var(--integration-on-normal-neutral-color);
    }

.wrapper select {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    appearance: none;
    appearance: base-select;
    opacity: 0;
  }

.wrapper:has(select:focus-visible) .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

::picker(select) {
  appearance: base-select;
  border: none;
  min-width: var(--ui-components-context-menu-menu-width);
  border-radius: 12px;
  background: var(--integration-container-global-color);
  box-shadow: var(--shadow-floating);
  padding: 4px 0;

  overflow-y: auto;
}

.wrapper.open-top select::picker(select) {
  position-area: block-start span-inline-end;
}

.wrapper option:not(.fleet-option) {
  min-height: var(
    --menu-navigation-components-navigation-item-touch-target-size
  );
  margin: 0 4px;
  padding: 0px
    var(--menu-navigation-components-navigation-item-padding-horizontal);
  border-radius: var(
    --menu-navigation-components-navigation-item-border-radius
  );
}

:is(.wrapper option:not(.fleet-option)) {
  border-color: var(--integration-flat-enabled-border-color);
  background-color: var(--integration-flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--integration-flat-enabled-border-color);
  --base-background-color: var(--integration-flat-enabled-background-color);
}

:is(.wrapper option:not(.fleet-option)):focus {
  outline: none;
}

.activated:is(.wrapper option:not(.fleet-option)) {
  border-color: var(--integration-flat-activated-border-color);
  background-color: var(--integration-flat-activated-background-color);
  --base-border-color: var(--integration-flat-activated-border-color);
  --base-background-color: var(--integration-flat-activated-background-color);
}

@media (hover:hover) {

:is(.wrapper option:not(.fleet-option)):hover {
    border-color: color-mix(in srgb, var(--integration-flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--integration-flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

:is(.wrapper option:not(.fleet-option)):active {
  border-color: var(--integration-flat-pressed-border-color);
  background-color: var(--integration-flat-pressed-background-color);
}

:is(.wrapper option:not(.fleet-option)):focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

:is(.wrapper option:not(.fleet-option)):disabled {
  border-color: var(--integration-flat-disabled-border-color);
  background-color: var(--integration-flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-flat-disabled-color) !important;
}

.disabled:is(.wrapper option:not(.fleet-option)) {
  border-color: var(--integration-flat-disabled-border-color);
  background-color: var(--integration-flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-flat-disabled-color) !important;
}

.wrapper option:not(.fleet-option) {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--integration-on-flat-active-color);

  display: flex;
  flex-direction: row;
  align-items: center;
}

:is(.wrapper option:not(.fleet-option)) .icon {
    color: var(--integration-on-flat-neutral-color);
  }

:is(.wrapper option:not(.fleet-option)) .text-container {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    flex-grow: 1;
    text-align: left;
  }

:is(.wrapper option:not(.fleet-option)) .text-container .label {
    padding-left: 0;
    padding-right: 0;
  }

:is(.wrapper option:not(.fleet-option)) .status {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-font-weight);
    font-size: var(--global-typography-ui-label-font-size);
    line-height: var(--global-typography-ui-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--integration-on-flat-neutral-color);
  }

:is(.wrapper option:not(.fleet-option)):disabled {
    color: var(--integration-on-flat-disabled-color);
  }

:is(.wrapper option:not(.fleet-option)):disabled .icon {
      color: var(--integration-on-flat-disabled-color);
    }

:is(.wrapper option:not(.fleet-option)):disabled .status {
      color: var(--integration-on-flat-disabled-color);
    }

:is(.wrapper option:not(.fleet-option)):checked {
  border-color: var(--integration-selected-enabled-border-color);
  background-color: var(--integration-selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--integration-selected-enabled-border-color);
  --base-background-color: var(--integration-selected-enabled-background-color);
}

:is(.wrapper option:not(.fleet-option)):checked:focus {
  outline: none;
}

.activated:is(.wrapper option:not(.fleet-option)):checked {
  border-color: var(--integration-selected-activated-border-color);
  background-color: var(--integration-selected-activated-background-color);
  --base-border-color: var(--integration-selected-activated-border-color);
  --base-background-color: var(--integration-selected-activated-background-color);
}

@media (hover:hover) {

:is(.wrapper option:not(.fleet-option)):checked:hover {
    border-color: color-mix(in srgb, var(--integration-selected-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--integration-selected-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

:is(.wrapper option:not(.fleet-option)):checked:active {
  border-color: var(--integration-selected-pressed-border-color);
  background-color: var(--integration-selected-pressed-background-color);
}

:is(.wrapper option:not(.fleet-option)):checked:focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

:is(.wrapper option:not(.fleet-option)):checked:disabled {
  border-color: var(--integration-selected-disabled-border-color);
  background-color: var(--integration-selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-selected-disabled-color) !important;
}

.disabled:is(.wrapper option:not(.fleet-option)):checked {
  border-color: var(--integration-selected-disabled-border-color);
  background-color: var(--integration-selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-selected-disabled-color) !important;
}

:is(.wrapper option:not(.fleet-option)):checked {
    color: var(--integration-on-selected-active-color);
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-active-font-weight);
    font-size: var(--global-typography-ui-body-active-font-size);
    line-height: var(--global-typography-ui-body-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
}

:is(.wrapper option:not(.fleet-option)):checked .icon {
      color: var(--integration-on-selected-active-color);
    }

:is(.wrapper option:not(.fleet-option)):checked .label {
      color: var(--integration-on-selected-active-color);
    }

:is(.wrapper option:not(.fleet-option)):checked .status {
      /* Keep status typography, but swap to the selected neutral color. */
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-label-font-weight);
      font-size: var(--global-typography-ui-label-font-size);
      line-height: var(--global-typography-ui-label-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      color: var(--integration-on-selected-neutral-color);
    }

:is(.wrapper option:not(.fleet-option)):checked:disabled {
      color: var(--integration-on-selected-disabled-color);
    }

:is(.wrapper option:not(.fleet-option)):checked:disabled .icon {
        color: var(--integration-on-selected-disabled-color);
      }

:is(.wrapper option:not(.fleet-option)):checked:disabled .status {
        color: var(--integration-on-selected-disabled-color);
      }

:is(.wrapper option:not(.fleet-option))::checkmark {
    display: none;
  }

slot[name="fleet"] {
  display: flex;
  flex: 1;
}

.wrapper option.fleet-option {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  padding: 0 !important;
}

:is(.wrapper option.fleet-option)::checkmark {
    display: none;
  }
`,d=class extends r{constructor(...e){super(...e),this.options=[],this.hasFleet=!1,this.fleetLabel=``,this.placeholder=``,this.disabled=!1,this.fullWidth=!1,this.openTop=!1}get selectedItem(){if(this.options.length!==0)return this.options.find(e=>e.value===this.value)}get fleetSelected(){return this.value===`fleet`}updateSelectedFleetStatus(){this.fleetItems.forEach(e=>{let t=e;t.selected=this.fleetSelected})}updated(e){super.updated(e),this.updateSelectedFleetStatus()}get renderButtonLabel(){return this.fleetSelected?e`<div class="label">${this.fleetLabel}</div>`:this.selectedItem?e`<div class="icon-container">${this.selectedItem.icon}</div>
        <div class="label">${this.selectedItem.label}</div>`:e`<div class="label placeholder">${this.placeholder}</div>`}render(){return e`
      <div
        class=${n({wrapper:!0,"full-width":this.fullWidth,"open-top":this.openTop,disabled:this.disabled})}
      >
        <div class="visible-wrapper">
          ${this.renderButtonLabel}
          <div class="icon">
            <obi-drop-down-google></obi-drop-down-google>
          </div>
        </div>
        <select @change=${this.changeHandler} ?disabled=${this.disabled}>
          ${this.hasFleet?e`
                  <option
                    value="fleet"
                    class="fleet-option"
                    ?selected=${this.fleetSelected}
                  >
                    <slot name="fleet"></slot>
                  </option>
                `:a}
          ${this.options.map(t=>e`<option
              value=${t.value}
              ?selected=${t.value===this.value}
              ?disabled=${t.disabled}
            >
              <div class="icon">${t.icon}</div>
              <div class="text-container">
                <div class="label">${t.label}</div>
                ${t.status?e`<div class="status">${t.status}</div>`:a}
              </div>
            </option>`)}
        </select>
      </div>
    `}changeHandler(e){let t=e.target;this.value=t.value,this.dispatchEvent(new CustomEvent(`change`,{detail:{value:this.value,label:this.value===`fleet`?this.fleetLabel:this.selectedItem?.label}}))}static{this.styles=s(u)}};c([i({type:Array})],d.prototype,`options`,void 0),c([i({type:Boolean})],d.prototype,`hasFleet`,void 0),c([i({type:String})],d.prototype,`fleetLabel`,void 0),c([i({type:String})],d.prototype,`value`,void 0),c([i({type:String})],d.prototype,`placeholder`,void 0),c([i({type:Boolean})],d.prototype,`disabled`,void 0),c([i({type:Boolean})],d.prototype,`fullWidth`,void 0),c([i({type:Boolean})],d.prototype,`openTop`,void 0),c([t({slot:`fleet`})],d.prototype,`fleetItems`,void 0),d=c([o(`obc-integration-dropdown-button`)],d);export{d as ObcIntegrationDropdownButton};