import{Tr as e,Xr as t,Yr as n,Zr as r,ai as i,cr as a,ii as o,ni as s,or as c,ri as l,ti as u}from"./index-BM83JqvP.js";var d=u`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: flex;
  width: 100%;
}

.wrapper {
  width: 100%;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: stretch;
  user-select: none;
  -webkit-user-select: none;
  appearance: none;
  border: none;
  background: transparent;
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-overline-font-weight);
  font-size: var(--global-typography-ui-overline-font-size);
  line-height: var(--global-typography-ui-overline-line-height);
  letter-spacing: var(--global-typography-ui-overline-letter-spacing);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  height: var(--menu-navigation-components-table-header-item-touch-target-size);
  padding: 0
    var(--menu-navigation-components-table-header-item-margin-horizontal);

  color: var(--element-neutral-color);
}

.wrapper.sortable {
  cursor: pointer;
}

.wrapper.sortable:focus {
  outline: none;
}

.wrapper.sortable .visible-wrapper {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper.sortable.activated .visible-wrapper {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper.sortable:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.sortable:active .visible-wrapper {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper.sortable:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.sortable:disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.sortable.disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.sortable:disabled {
  cursor: not-allowed;
}

.wrapper.sortable.disabled {
  cursor: not-allowed;
}

.wrapper.checked {
  cursor: pointer;
}

.wrapper.checked:focus {
  outline: none;
}

.wrapper.checked .visible-wrapper {
  border-color: var(--amplified-enabled-border-color);
  background-color: var(--amplified-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--amplified-enabled-border-color);
  --base-background-color: var(--amplified-enabled-background-color);
}

.wrapper.checked.activated .visible-wrapper {
  border-color: var(--amplified-activated-border-color);
  background-color: var(--amplified-activated-background-color);
  --base-border-color: var(--amplified-activated-border-color);
  --base-background-color: var(--amplified-activated-background-color);
}

@media (hover:hover) {

.wrapper.checked:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--amplified-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--amplified-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.checked:active .visible-wrapper {
  border-color: var(--amplified-pressed-border-color);
  background-color: var(--amplified-pressed-background-color);
}

.wrapper.checked:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.checked:disabled .visible-wrapper {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-amplified-disabled-color) !important;
}

.wrapper.checked.disabled .visible-wrapper {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-amplified-disabled-color) !important;
}

.wrapper.checked:disabled {
  cursor: not-allowed;
}

.wrapper.checked.disabled {
  cursor: not-allowed;
}

.wrapper.checked {
  color: var(--instrument-enhanced-secondary-color);
}

.wrapper.style-narrow {
  padding: 0;
  height: var(--menu-navigation-components-table-header-item-icon-size);
}

.wrapper.style-narrow .visible-wrapper {
    border-radius: 0;
    border-width: 0;
    min-height: var(--menu-navigation-components-table-header-item-icon-size);
  }

.wrapper .visible-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  min-height: var(
    --menu-navigation-components-table-header-item-visual-target-size
  );
  border-radius: var(
    --menu-navigation-components-table-header-item-border-radius
  );
  padding: 0
    var(--menu-navigation-components-table-header-item-padding-horizontal);
}

.wrapper .label {
  padding: 0 var(--menu-navigation-components-table-header-item-label-spacing);
  white-space: nowrap;
  flex-grow: 1;
  text-align: left;
}

/* Icon containers */
.wrapper .leading,
.wrapper .trailing,
.wrapper .sort-icon {
  display: inline-flex;
  align-items: center;
}

.wrapper.has-leading-icon .leading,
.wrapper .sort-icon {
  width: var(--menu-navigation-components-table-header-item-icon-size);
  height: var(--menu-navigation-components-table-header-item-icon-size);
}

/* Disabled text color alignment */
.wrapper:disabled .label,
.wrapper.disabled .label {
  color: var(--element-disabled-color);
}

.divider {
  display: flex;
  height: 24px;
  align-items: center;
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  margin: auto;
  width: 1px;
  background-color: var(--border-divider-color);
}
`,f=i({ObcTableHeaderItem:()=>h,ObcTableHeaderItemSortDirection:()=>m,ObcTableHeaderItemType:()=>p}),p=function(e){return e.Regular=`Regular`,e.IconOnly=`IconOnly`,e.Narrow=`Narrow`,e}({}),m=function(e){return e.None=`none`,e.Asc=`asc`,e.Desc=`desc`,e}({}),h=class extends t{constructor(...e){super(...e),this.type=`Regular`,this.disabled=!1,this.hasLeadingIcon=!1,this.sortDirection=`none`,this.showDivider=!1,this.checked=!1,this.sortable=!1}render(){let t={wrapper:!0,[`style-${(this.type??`Regular`).toLowerCase()}`]:!0,sortable:this.sortable,disabled:this.disabled,"has-leading-icon":this.hasLeadingIcon,"sorted-asc":this.sortDirection===`asc`,"sorted-desc":this.sortDirection===`desc`,checked:this.checked},n=this.sortable?c`button`:c`div`;return a`
      <${n}
        class=${e(t)}
        ?disabled=${this.disabled}
        part="wrapper"
      >
        <div class="visible-wrapper" part="visible-wrapper">
          ${this.hasLeadingIcon?a`<span class="leading" part="leading"
                  ><slot name="leading-icon"></slot
                ></span>`:r}
          ${this.type===`IconOnly`?r:a`<span class="label" part="label"><slot></slot></span>`}
          ${this.sortable?a`<span class="trailing sort-icon" part="sort-icon"
                  >${this._renderSortIcon()}</span
                >`:r}
        </div>
        ${this.showDivider?a`<div class="divider" part="divider"></div>`:r}
      </${n}>
    `}_renderSortIcon(){switch(this.sortDirection){case`asc`:return a`<obi-chevron-up-google></obi-chevron-up-google>`;case`desc`:return a`<obi-chevron-down-google></obi-chevron-down-google>`;default:return r}}static{this.styles=s(d)}};l([n({type:String})],h.prototype,`type`,void 0),l([n({type:Boolean})],h.prototype,`disabled`,void 0),l([n({type:Boolean})],h.prototype,`hasLeadingIcon`,void 0),l([n({type:String})],h.prototype,`sortDirection`,void 0),l([n({type:Boolean})],h.prototype,`showDivider`,void 0),l([n({type:Boolean})],h.prototype,`checked`,void 0),l([n({type:Boolean})],h.prototype,`sortable`,void 0),h=l([o(`obc-table-header-item`)],h);export{f as n,p as t};