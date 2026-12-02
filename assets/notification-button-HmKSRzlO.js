import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ii as a,ni as o,ri as s,ti as c}from"./index-ChT0uVmO.js";import"./icon-notification-filled-B_Gcx1zG.js";var l=c`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: inline-block;
}

.wrapper {
  position: relative;
  user-select: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: var(--app-components-notification-button-touch-target-size);
  min-width: var(--app-components-notification-button-touch-target-size);
  padding: 0;
  margin: 0;
  border: none;
  background: none;
  box-sizing: border-box;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

/* Flat style - when no counter */
.wrapper.flat {
  cursor: pointer;
}
.wrapper.flat:focus {
  outline: none;
}
.wrapper.flat .visible-wrapper {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}
.wrapper.flat.activated .visible-wrapper {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}
@media (hover:hover) {
.wrapper.flat:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}
.wrapper.flat:active .visible-wrapper {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}
.wrapper.flat:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}
.wrapper.flat:disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}
.wrapper.flat.disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}
.wrapper.flat:disabled {
  cursor: not-allowed;
}
.wrapper.flat.disabled {
  cursor: not-allowed;
}

/* Normal style - when has counter */
.wrapper.normal {
  cursor: pointer;
}
.wrapper.normal:focus {
  outline: none;
}
.wrapper.normal .visible-wrapper {
  border-color: var(--normal-enabled-border-color);
  background-color: var(--normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--normal-enabled-border-color);
  --base-background-color: var(--normal-enabled-background-color);
}
.wrapper.normal.activated .visible-wrapper {
  border-color: var(--normal-activated-border-color);
  background-color: var(--normal-activated-background-color);
  --base-border-color: var(--normal-activated-border-color);
  --base-background-color: var(--normal-activated-background-color);
}
@media (hover:hover) {
.wrapper.normal:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--normal-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--normal-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}
.wrapper.normal:active .visible-wrapper {
  border-color: var(--normal-pressed-border-color);
  background-color: var(--normal-pressed-background-color);
}
.wrapper.normal:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}
.wrapper.normal:disabled .visible-wrapper {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}
.wrapper.normal.disabled .visible-wrapper {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}
.wrapper.normal:disabled {
  cursor: not-allowed;
}
.wrapper.normal.disabled {
  cursor: not-allowed;
}

/* Enhanced style - when has counter and enhanced */
.wrapper.enhanced {
  cursor: pointer;
}
.wrapper.enhanced:focus {
  outline: none;
}
.wrapper.enhanced .visible-wrapper {
  border-color: var(--notification-enabled-border-color);
  background-color: var(--notification-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--notification-enabled-border-color);
  --base-background-color: var(--notification-enabled-background-color);
}
.wrapper.enhanced.activated .visible-wrapper {
  border-color: var(--notification-activated-border-color);
  background-color: var(--notification-activated-background-color);
  --base-border-color: var(--notification-activated-border-color);
  --base-background-color: var(--notification-activated-background-color);
}
@media (hover:hover) {
.wrapper.enhanced:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--notification-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--notification-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}
.wrapper.enhanced:active .visible-wrapper {
  border-color: var(--notification-pressed-border-color);
  background-color: var(--notification-pressed-background-color);
}
.wrapper.enhanced:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}
.wrapper.enhanced:disabled .visible-wrapper {
  border-color: var(--notification-disabled-border-color);
  background-color: var(--notification-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-notification-disabled-color) !important;
}
.wrapper.enhanced.disabled .visible-wrapper {
  border-color: var(--notification-disabled-border-color);
  background-color: var(--notification-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-notification-disabled-color) !important;
}
.wrapper.enhanced:disabled {
  cursor: not-allowed;
}
.wrapper.enhanced.disabled {
  cursor: not-allowed;
}

.visible-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  border-radius: var(--ui-components-button-border-radius-top-left)
    var(--ui-components-button-border-radius-top-right)
    var(--ui-components-button-border-radius-bottom-right)
    var(--ui-components-button-border-radius-bottom-left);
}

/* Visible wrapper when no counter (flat) */
.wrapper.flat .visible-wrapper {
  height: var(--ui-components-icon-button-visual-target-size);
  min-width: var(--ui-components-icon-button-visual-target-size);
}

/* Visible wrapper when has counter (normal or enhanced) */
.wrapper.has-counter .visible-wrapper {
  height: var(--app-components-notification-button-visual-target-size);
  min-width: var(--app-components-notification-button-visual-target-size);
  padding: 0 var(--app-components-notification-button-padding-horizontal);
  gap: var(--app-components-notification-button-counter-spacing);
}

/* Visible wrapper when active but no counter (normal or enhanced) */
.wrapper.is-active:not(.has-counter):not(.flat) .visible-wrapper {
  height: var(--app-components-notification-button-visual-target-size);
  min-width: var(--app-components-notification-button-visual-target-size);
  padding: 0 var(--app-components-notification-button-padding-horizontal);
}

/* Enhanced notification background */
.wrapper.enhanced .visible-wrapper {
  border-color: var(--notification-enabled-border-color);
  background: var(--notification-enabled-background-color);
}

.icon-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--ui-components-icon-button-icon-size);
  height: var(--global-size-spacing-icon-icon-size-regular);
}

obi-notification,
obi-notification-filled {
  width: 100%;
  height: 100%;
  flex-shrink: 0;
}

::slotted([slot="icon"]) {
  width: 100%;
  height: 100%;
  color: inherit;
  flex-shrink: 0;
}

.count-label {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-button-font-weight);
  font-size: var(--global-typography-ui-button-font-size);
  line-height: var(--global-typography-ui-button-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  line-height: 1;
  white-space: nowrap;
}

/* Flat style (no counter) color rules */
.wrapper.flat obi-notification,
.wrapper.flat ::slotted([slot="icon"]) {
  color: var(--on-flat-neutral-color);
}

.wrapper.flat.is-active obi-notification-filled,
.wrapper.flat.is-active ::slotted([slot="icon"]) {
  color: var(--notification-enabled-background-color);
}

/* Normal style (with counter) color rules - always notification color when normal */
.wrapper.normal obi-notification,
.wrapper.normal obi-notification-filled,
.wrapper.normal ::slotted([slot="icon"]) {
  color: var(--notification-enabled-background-color);
}

.wrapper.normal .count-label {
  color: var(--on-normal-active-color);
}

/* Enhanced style (with counter) color rules */
.wrapper.enhanced obi-notification,
.wrapper.enhanced obi-notification-filled,
.wrapper.enhanced ::slotted([slot="icon"]) {
  color: var(--on-notification-active-color);
}

.wrapper.enhanced .count-label {
  color: var(--on-alarm-active-color);
}

@media (prefers-reduced-motion: reduce) {
  .wrapper {
    transition: none;
  }
}
`,u=function(e){return e.Flat=`flat`,e.Normal=`normal`,e.Enhanced=`enhanced`,e}({}),d=class extends n{constructor(...e){super(...e),this.buttonStyle=`flat`,this.count=0,this.showCount=!1,this.isActive=!1,this.ariaLabel=`Notifications`}render(){let n=this.isActive&&this.buttonStyle===`normal`,r=this.isActive&&this.buttonStyle===`enhanced`,a=this.buttonStyle===`flat`||!n&&!r,o=(n||r)&&this.showCount,s={wrapper:!0,"is-active":this.isActive,"has-counter":o,flat:a,normal:n,enhanced:r};return e`
      <button
        class="${t(s)}"
        @click="${this.handleClick}"
        aria-label="${this.ariaLabel}${o?`, ${this.count} new`:``}"
        aria-pressed="${this.isActive}"
        role="button"
        type="button"
      >
        <div class="${t({"visible-wrapper":!0})}">
          <div class="icon-container">
            <slot name="icon"> ${this.renderDefaultIcon()} </slot>
          </div>
          ${o?e` <span class="count-label">${this.count}</span> `:i}
        </div>
      </button>
    `}renderDefaultIcon(){return this.isActive?e`<obi-notification-filled></obi-notification-filled>`:e`<obi-notification></obi-notification>`}handleClick(){let e=new CustomEvent(`obc-click`,{detail:{count:this.count,isActive:!this.isActive},composed:!0,bubbles:!0});this.dispatchEvent(e)}static{this.styles=o(l)}};s([r({type:String})],d.prototype,`buttonStyle`,void 0),s([r({type:Number})],d.prototype,`count`,void 0),s([r({type:Boolean})],d.prototype,`showCount`,void 0),s([r({type:Boolean})],d.prototype,`isActive`,void 0),s([r({type:String})],d.prototype,`ariaLabel`,void 0),d=s([a(`obc-notification-button`)],d);export{u as NotificationButtonStyle,d as ObcNotificationButton};