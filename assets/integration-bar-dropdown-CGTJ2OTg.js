import{$r as e,Pr as t,Xr as n,Yr as r,Zr as i,ii as a,ni as o,ri as s,ti as c}from"./index-BEPnIv44.js";import"./icon-configure-DdW6q9f1.js";import"./icon-link-B_PcsiXz.js";import"./icon-screen-desk-BJaSW8eJ.js";import{n as l}from"./events-BBsqEchW.js";import{NotificationButtonStyle as u}from"./notification-button-CD_9qX3A.js";import"./integration-tabs-B9n3gZtv.js";var d=c`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

.wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: var(--app-components-topbar-touch-target-size);
  padding: 0 var(--app-components-topbar-margin-global);
  background: var(--integration-container-global-color);
  box-shadow: var(--shadow-flat);
}

.wrapper .left-side,.wrapper .right-side {
    display: flex;
    align-items: center;
  }

.status {
  display: flex;
  margin-left: var(--app-components-integration-system-topbar-item-spacing);
  padding: 8px
    var(--app-components-integration-system-status-indicator-padding-horizontal);
  height: 40px;
  align-items: center;
  gap: var(--app-components-integration-system-status-indicator-label-spacing);
  border-radius: var(
    --app-components-integration-system-status-indicator-border-radius
  );
  border: 1px solid var(--integration-border-outline);
  background: var(--integration-container-section-color);
}

.status .status-item {
    display: flex;
  }

:is(.status .status-item) .status-icon {
      color: var(--integration-on-normal-neutral-color);
      width: var(
        --app-components-integration-system-status-indicator-icon-size
      );
      height: var(
        --app-components-integration-system-status-indicator-icon-size
      );
    }

:is(.status .status-item) .status-label::slotted(*) {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-font-weight);
      font-size: var(--global-typography-ui-body-font-size);
      line-height: var(--global-typography-ui-body-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      color: var(--integration-on-normal-active-color);
      padding: 0
        var(--app-components-integration-system-status-indicator-label-spacing);
    }

.status .divider {
    width: 1px;
    height: var(--ui-components-divider-height-regular);
    background-color: var(--integration-border-divider);
  }
`,f=class extends n{constructor(...e){super(...e),this.showHomeButton=!1,this.homeButtonActivated=!1,this.showLinkButton=!1,this.linkButtonActivated=!1,this.showClock=!1,this.showAlertButton=!1,this.alertButtonActivated=!1,this.showNotificationButton=!1,this.notificationButtonActivated=!1,this.notificationCount=0,this.showNotificationCount=!1,this.showScreenButton=!1,this.screenButtonActivated=!1,this.showUserButton=!1,this.userButtonActivated=!1,this.showDimmingButton=!1,this.dimmingButtonActivated=!1,this.showSystemButton=!1,this.systemButtonActivated=!1,this.nStatusFields=0,this.hasRightTrayLeading=!1}renderStatusFields(){if(this.nStatusFields<=0)return i;let t=[];for(let n=0;n<this.nStatusFields;n++)n>0&&t.push(e`<div class="divider"></div>`),t.push(e`
        <div class="status-item">
          <slot class="status-icon" name="status-icon-${n+1}"></slot>
          <slot class="status-label" name="status-label-${n+1}"></slot>
        </div>
      `);return e`<div class="status">${t}</div>`}renderIconButton(t,n,r,i,a){return e`<obc-icon-button
      class="${t}-button"
      part="${t}-button"
      variant="integration"
      aria-label=${r}
      @click=${a}
      ?activated=${n}
    >
      ${i}
    </obc-icon-button>`}render(){return e`
      <div class="wrapper">
        <div class="left-side">
          ${this.showHomeButton?this.renderIconButton(`home`,this.homeButtonActivated,t(`Home`),e`<obi-home></obi-home>`,()=>this.dispatchEvent(new CustomEvent(`home-button-clicked`))):i}
          ${this.showLinkButton?this.renderIconButton(`link`,this.linkButtonActivated,t(`Link`),e`<obi-link></obi-link>`,()=>this.dispatchEvent(new CustomEvent(`link-button-clicked`))):i}
          <slot name="vessel-selector"></slot>
          ${this.renderStatusFields()}
        </div>
        <div class="right-side">
          ${this.hasRightTrayLeading?e`<slot name="right-tray-leading"></slot>`:i}
          ${this.showAlertButton?this.renderIconButton(`alert`,this.alertButtonActivated,t(`Alerts`),e`<obi-alerts></obi-alerts>`,()=>this.dispatchEvent(new CustomEvent(`alert-button-clicked`))):i}
          ${this.showNotificationButton?e`<obc-notification-button
                  @obc-click=${l}
                  @click=${()=>this.dispatchEvent(new CustomEvent(`notification-button-clicked`))}
                  .buttonStyle=${u.Enhanced}
                  .showCount=${this.showNotificationCount}
                  .count=${this.notificationCount}
                  ?isActive=${this.notificationButtonActivated}
                ></obc-notification-button>`:i}
          ${this.showScreenButton?this.renderIconButton(`screen`,this.screenButtonActivated,t(`Screen`),e`<obi-screen-desk></obi-screen-desk>`,()=>this.dispatchEvent(new CustomEvent(`screen-button-clicked`))):i}
          ${this.showSystemButton?this.renderIconButton(`system`,this.systemButtonActivated,t(`System`),e`<obi-configure></obi-configure>`,()=>this.dispatchEvent(new CustomEvent(`system-button-clicked`))):i}
          ${this.showDimmingButton?this.renderIconButton(`dimming`,this.dimmingButtonActivated,t(`Dimming`),e`<obi-palette-day-night-iec></obi-palette-day-night-iec>`,()=>this.dispatchEvent(new CustomEvent(`dimming-button-clicked`))):i}
          ${this.showUserButton?this.renderIconButton(`user`,this.userButtonActivated,t(`User`),e`<obi-user></obi-user>`,()=>this.dispatchEvent(new CustomEvent(`user-button-clicked`))):i}
          ${this.showClock?e`<slot name="clock"></slot>`:i}
        </div>
      </div>
    `}static{this.styles=o(d)}};s([r({type:Boolean})],f.prototype,`showHomeButton`,void 0),s([r({type:Boolean})],f.prototype,`homeButtonActivated`,void 0),s([r({type:Boolean})],f.prototype,`showLinkButton`,void 0),s([r({type:Boolean})],f.prototype,`linkButtonActivated`,void 0),s([r({type:Boolean})],f.prototype,`showClock`,void 0),s([r({type:Boolean})],f.prototype,`showAlertButton`,void 0),s([r({type:Boolean})],f.prototype,`alertButtonActivated`,void 0),s([r({type:Boolean})],f.prototype,`showNotificationButton`,void 0),s([r({type:Boolean})],f.prototype,`notificationButtonActivated`,void 0),s([r({type:Number})],f.prototype,`notificationCount`,void 0),s([r({type:Boolean})],f.prototype,`showNotificationCount`,void 0),s([r({type:Boolean})],f.prototype,`showScreenButton`,void 0),s([r({type:Boolean})],f.prototype,`screenButtonActivated`,void 0),s([r({type:Boolean})],f.prototype,`showUserButton`,void 0),s([r({type:Boolean})],f.prototype,`userButtonActivated`,void 0),s([r({type:Boolean})],f.prototype,`showDimmingButton`,void 0),s([r({type:Boolean})],f.prototype,`dimmingButtonActivated`,void 0),s([r({type:Boolean})],f.prototype,`showSystemButton`,void 0),s([r({type:Boolean})],f.prototype,`systemButtonActivated`,void 0),s([r({type:Number})],f.prototype,`nStatusFields`,void 0),s([r({type:Boolean})],f.prototype,`hasRightTrayLeading`,void 0),f=s([a(`obc-integration-bar-dropdown`)],f);export{f as ObcIntegrationBarDropdown};