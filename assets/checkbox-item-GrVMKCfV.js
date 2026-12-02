import{$r as e,Sr as t,Tr as n,Xr as r,Yr as i,Zr as a,ai as o,ii as s,ni as c,qr as l,ri as u,ti as d}from"./index-thUkKZhw.js";import{n as f,t as p}from"./checkbox-Dp4jzcHx.js";import{t as m}from"./style-map-k9v6hQcD.js";var h=d`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
}

* {
  box-sizing: border-box;
}

.checkbox-item-container {
  display: flex;
  width: 100%;
  height: var(--ui-components-checkbox-touch-target-size);
  padding: 0px var(--ui-components-checkbox-margin);
  align-items: center;
  flex-shrink: 0;
  user-select: none;
  cursor: pointer;
}

.checkbox-item-container.has-description {
    /* a second text line outgrows the fixed row; the hover surface follows */
    height: auto;
    min-height: var(--ui-components-checkbox-touch-target-size);
  }

.checkbox-item-container.disabled {
    cursor: not-allowed;
  }

.checkbox-item-container .chevron-container {
    display: flex;
    width: var(--global-size-spacing-touch-target-min);
    min-width: var(--global-size-spacing-touch-target-min);
    height: var(--global-size-spacing-touch-target-min);
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

.checkbox-item-container .nested-spacer {
    /* one indent step per level above 1; --checkbox-item-depth is set inline */
    width: calc(
      var(--checkbox-item-depth, 0) *
        var(--ui-components-checkbox-nested-item-padding-left)
    );
    flex-shrink: 0;
    align-self: stretch;
  }

:is(.checkbox-item-container .chevron-button) {
  cursor: pointer;
}

:is(.checkbox-item-container .chevron-button):focus {
  outline: none;
}

:is(.checkbox-item-container .chevron-button) .chevron-visible {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.activated:is(.checkbox-item-container .chevron-button) .chevron-visible {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

:is(.checkbox-item-container .chevron-button):hover .chevron-visible {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

:is(.checkbox-item-container .chevron-button):active .chevron-visible {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

:is(.checkbox-item-container .chevron-button):focus-visible .chevron-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

:is(.checkbox-item-container .chevron-button):disabled .chevron-visible {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.disabled:is(.checkbox-item-container .chevron-button) .chevron-visible {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

:is(.checkbox-item-container .chevron-button):disabled {
  cursor: not-allowed;
}

.disabled:is(.checkbox-item-container .chevron-button) {
  cursor: not-allowed;
}

.checkbox-item-container .chevron-button {
    appearance: none;
    border: none;
    background: transparent;
    padding: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: var(--on-flat-neutral-color);
  }

:is(.checkbox-item-container .chevron-button):disabled {
      cursor: not-allowed;
    }

.checkbox-item-container .chevron-visible {
    /* same visible box as obc-icon-button so the two align in one list */
    width: var(--ui-components-icon-button-visual-target-size);
    height: var(--ui-components-icon-button-visual-target-size);
    border-radius: var(--ui-components-button-border-radius-top-left);
    display: flex;
    align-items: center;
    justify-content: center;
  }

.checkbox-item-container .chevron-icon {
    width: var(--global-size-spacing-icon-icon-size-regular);
    height: var(--global-size-spacing-icon-icon-size-regular);
  }

.checkbox-item-container .checkbox-label-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 0; /* lets the label ellipsis instead of widening the row */
    padding: 0 var(--global-size-spacing-list-item-padding-vertical) 0 0;
    margin-left: calc(
      var(--global-size-spacing-list-item-padding-vertical) / -2
    );
    flex-grow: 1;
  }

.checkbox-item-container .checkbox-label {
    color: var(--element-active-color);
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

:is(.status-checked,.status-mixed) :is(.checkbox-item-container .checkbox-label) {
      color: var(--element-active-color);
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-active-font-weight);
      font-size: var(--global-typography-ui-body-active-font-size);
      line-height: var(--global-typography-ui-body-active-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

.disabled :is(.checkbox-item-container .checkbox-label) {
      color: var(--element-disabled-color);
    }

.checkbox-item-container .checkbox-description {
    color: var(--element-active-color);
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-font-weight);
    font-size: var(--global-typography-ui-label-font-size);
    line-height: var(--global-typography-ui-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

.disabled :is(.checkbox-item-container .checkbox-description) {
      color: var(--element-disabled-color);
    }

.checkbox-item-container.hover-style-touch-target {
  cursor: pointer;
}

.checkbox-item-container.hover-style-touch-target:focus {
  outline: none;
}

.checkbox-item-container.hover-style-touch-target .content-container {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.checkbox-item-container.hover-style-touch-target.activated .content-container {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.checkbox-item-container.hover-style-touch-target:hover .content-container {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.checkbox-item-container.hover-style-touch-target:active .content-container {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.checkbox-item-container.hover-style-touch-target:focus-visible .content-container {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.checkbox-item-container.hover-style-touch-target:disabled .content-container {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.checkbox-item-container.hover-style-touch-target.disabled .content-container {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.checkbox-item-container.hover-style-touch-target:disabled {
  cursor: not-allowed;
}

.checkbox-item-container.hover-style-touch-target.disabled {
  cursor: not-allowed;
}

.checkbox-item-container.hover-style-visual-target .content-container {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.content-container {
  display: flex;
  width: 100%;
  height: 100%;
  margin-left: 0px;
  gap: 0;
  padding: 0;
  align-items: center;
  box-shadow: none;
  border-radius: var(--ui-components-checkbox-list-item-border-radius);
}

.checkbox-item-container.hover-style-visual-target:not(.is-nested) .content-container {
    margin-left: calc(var(--ui-components-checkbox-padding-horizontal) * -1);
  }

.checkbox-item-container.hover-style-visual-target:hover .content-container,.checkbox-item-container.hover-style-visual-target:active .content-container,.checkbox-item-container.hover-style-visual-target:focus-within .content-container {
    background: transparent;
    box-shadow: none;
  }

.checkbox-item-container.hover-style-touch-target:not(.disabled):has(obc-checkbox[data-focus-visible]) .content-container {
    box-shadow: inset 0 0 0 var(--global-size-spacing-border-weight-focusframe)
      var(--border-focus-color);
  }
`,g=o({ObcCheckboxItem:()=>y,ObcCheckboxItemHoverStyle:()=>v,ObcCheckboxItemState:()=>_}),_=function(e){return e.enabled=`enabled`,e.disabled=`disabled`,e}({}),v=function(e){return e.touchTarget=`touch-target`,e.visualTarget=`visual-target`,e}({}),y=class extends r{constructor(...e){super(...e),this.status=f.unchecked,this.state=`enabled`,this.disabled=!1,this.focusable=!0,this.label=``,this.description=``,this.level=0,this.expandable=!1,this.expanded=!1,this.hoverStyle=`touch-target`,this.ariaDescribedBy=``}get isDisabled(){return this.disabled||this.state===`disabled`}toggleStatusFromItem(){this.status=this.status===f.checked?f.unchecked:f.checked,this.dispatchEvent(new CustomEvent(`change`,{detail:{status:this.status,disabled:this.isDisabled}}))}handleItemClick(e){if(this.isDisabled)return;let t=e.composedPath();this.checkboxElement&&t.includes(this.checkboxElement)||this.chevronButton&&t.includes(this.chevronButton)||this.toggleStatusFromItem()}handleChevronClick(e){e.stopPropagation(),this.dispatchEvent(new CustomEvent(`expand-toggle`,{detail:!this.expanded,bubbles:!0,composed:!0}))}handleCheckboxChange(e){let t=e;this.status=t.detail.status,this.dispatchEvent(new CustomEvent(`change`,{detail:t.detail}))}focus(e){this.checkboxElement?.focus(e)}renderChevron(){return this.expandable?e`<button
      type="button"
      class="chevron-button"
      aria-expanded=${this.expanded?`true`:`false`}
      aria-label=${t(this.label.trim()||void 0)}
      ?disabled=${this.isDisabled}
      @click=${this.handleChevronClick}
    >
      <span class="chevron-visible">
        ${this.expanded?e`<obi-chevron-down-google
                class="chevron-icon"
              ></obi-chevron-down-google>`:e`<obi-chevron-right-google
                class="chevron-icon"
              ></obi-chevron-right-google>`}
      </span>
    </button>`:a}render(){let r=this.isDisabled,i=!(this.hoverStyle===`touch-target`&&!r),o=Math.max(0,Math.floor(this.level)-1),s=this.level>=1||this.expandable,c=this.label.trim().length>0?this.label:void 0;return e`
      <div
        class=${n({"checkbox-item-container":!0,[`status-${this.status}`]:!0,[`hover-style-${this.hoverStyle}`]:!0,"is-nested":s,"has-description":this.description!==``,disabled:r})}
        @click=${this.handleItemClick}
      >
        ${o>0?e`<div
                class="nested-spacer"
                aria-hidden="true"
                style=${m({"--checkbox-item-depth":String(o)})}
              ></div>`:a}
        ${s?e`<div class="chevron-container">${this.renderChevron()}</div>`:a}
        <div class="content-container">
          <obc-checkbox
            .focusable=${this.focusable}
            .status=${this.status}
            .state=${p.enabled}
            .disabled=${r}
            .hasHoverEffects=${i}
            aria-label=${t(c)}
            aria-describedby=${t(this.ariaDescribedBy||void 0)}
            @change=${this.handleCheckboxChange}
          ></obc-checkbox>
          <div class="checkbox-label-container">
            <span class="checkbox-label">${this.label}</span>
            ${this.description?e`<span class="checkbox-description"
                    >${this.description}</span
                  >`:a}
          </div>
        </div>
      </div>
    `}static{this.styles=c(h)}};u([i({type:String})],y.prototype,`status`,void 0),u([i({type:String})],y.prototype,`state`,void 0),u([i({type:Boolean})],y.prototype,`disabled`,void 0),u([i({type:Boolean,attribute:!1})],y.prototype,`focusable`,void 0),u([i({type:String})],y.prototype,`label`,void 0),u([i({type:String})],y.prototype,`description`,void 0),u([i({type:Number,reflect:!0})],y.prototype,`level`,void 0),u([i({type:Boolean,reflect:!0})],y.prototype,`expandable`,void 0),u([i({type:Boolean,reflect:!0})],y.prototype,`expanded`,void 0),u([i({type:String})],y.prototype,`hoverStyle`,void 0),u([i({type:String,attribute:`aria-describedby`,reflect:!0})],y.prototype,`ariaDescribedBy`,void 0),u([l(`obc-checkbox`)],y.prototype,`checkboxElement`,void 0),u([l(`.chevron-button`)],y.prototype,`chevronButton`,void 0),y=u([s(`obc-checkbox-item`)],y);export{v as n,g as r,y as t};