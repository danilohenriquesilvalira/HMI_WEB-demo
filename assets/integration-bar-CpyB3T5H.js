import{$r as e,Jr as t,Pr as n,Tr as r,Xr as i,Yr as a,Zr as o,ii as s,ni as c,ri as l,ti as u}from"./index-ChT0uVmO.js";import"./icon-configure-CDBK61HA.js";import"./icon-link-DhylPXpA.js";import"./icon-screen-desk-DwIxJ4xa.js";import"./icon-ship-BlyAmh6q.js";import"./integration-tabs-D2Zs1ADb.js";import{IntegrationButtonType as d,IntegrationButtonVariant as f}from"./integration-button-BEIlf0y7.js";var p=u`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: block;
  width: 100%;
}

.wrapper {
  display: flex;
  padding: 0 var(--app-components-integration-system-topbar-margin-global);
  justify-content: space-between;
  align-items: center;
  background: var(--integration-container-global-color);
  box-shadow: var(--shadow-flat-x) var(--shadow-flat-y) var(--shadow-flat-blur)
    var(--shadow-flat-spread) var(--shadow-flat-color);
}

.content-container {
  display: flex;
  flex: 1;
}

.fleet-vessel-container {
  display: flex;
  align-items: flex-start;
  flex: 1 1 auto;
}

.fleet-button {
  flex: initial;
}

.vessel-container {
  display: flex;
  flex: 1 1 auto;
}

.integration-buttons-slot::slotted(*) {
  display: flex;
  flex: 1;
}

.hug-buttons-slot::slotted(*) {
  display: flex;
  flex: 0 1 auto;
}

.hug-buttons-slot,
.integration-buttons-slot {
  display: contents;
}

.home-button,
.link-button {
  width: var(--app-components-integration-system-icon-button-touch-target);
  height: var(--app-components-integration-system-icon-button-touch-target);
  justify-content: center;
  align-items: center;
  gap: 14px;
  flex: initial;
}

.right-content-container {
  display: flex;
  align-self: stretch;
  align-items: center;
  flex: initial;
}

.right-content-container.buttons-on-bar {
  border-left: var(
      --app-components-integration-system-navigation-item-horizontal-stroke-weight-right,
      1px
    )
    solid
    var(
      --integration-beta-flat-enabled-border-color,
      var(--integration-border-outline)
    );
}

.right-side-system-menu-container {
  position: absolute;
  position-anchor: --settings-menu-anchor;
  top: anchor(bottom);
  justify-self: anchor-center;
}

.vessel-button-placeholder {
  flex: 1 1 auto;
}
`,m=class extends i{constructor(...e){super(...e),this.hideHomeButton=!1,this.showClock=!1,this.showLinkButton=!1,this.linkButtonActivated=!1,this.showUserButton=!1,this.userButtonActivated=!1,this.showDimmingButton=!1,this.dimmingButtonActivated=!1,this.showSystemButton=!1,this.systemButtonActivated=!1,this.showScreenButton=!1,this.screenButtonActivated=!1,this.showNotificationButton=!1,this.notificationButtonActivated=!1,this.showAlertButton=!1,this.alertButtonActivated=!1,this.showFleetButton=!1,this.fleetButtonSelected=!1,this.fleetButtonActivated=!1,this.fleetButtonLabel=`Fleet`,this.hasRightTrayLeading=!1,this.buttonsOnBar=!1}onFleetButtonClick(){this.dispatchEvent(new CustomEvent(`fleet-button-click`))}onHugButtonsSlotChange(e){e.currentTarget.assignedElements({flatten:!0}).forEach(e=>{if(e.tagName===`OBC-INTEGRATION-BUTTON`){let t=e;t.type=d.hug}}),this.buttonsOnBar=!0}onButtonsSlotChange(){this.buttonsOnBar=!0}render(){let t=this.fleetButtonActivated;return e`
      <nav class="wrapper">
        <div class="content-container">
          ${this.hideHomeButton?null:e`<obc-icon-button
                  class="home-button"
                  variant="integration"
                  aria-label=${n(`Home`)}
                >
                  <obi-home></obi-home>
                </obc-icon-button>`}
          ${this.showLinkButton?e`<obc-icon-button
                  class=${r({"link-button":!0,activated:this.linkButtonActivated})}
                  part="link-button"
                  variant="integration"
                  aria-label=${n(`Link`)}
                  @click=${()=>this.dispatchEvent(new CustomEvent(`link-button-clicked`))}
                  ?activated=${this.linkButtonActivated}
                >
                  <obi-link></obi-link>
                </obc-icon-button>`:null}
          <div class=${r({"fleet-vessel-container":!0})}>
            ${this.showFleetButton?e`<obc-integration-button
                    class="fleet-button"
                    .variant=${f.normal}
                    ?selected=${this.fleetButtonSelected}
                    ?activated=${this.fleetButtonActivated}
                    style=${t?`anchor-name: --integration-menu-anchor;`:``}
                    @click=${()=>this.onFleetButtonClick()}
                  >
                    <span slot="label">${this.fleetButtonLabel}</span>
                  </obc-integration-button>`:o}
            <div class="vessel-container">
              ${this.buttonsOnBar?o:e`<div class="vessel-button-placeholder"></div>`}
              <slot
                class="hug-buttons-slot"
                name="hug-buttons"
                @slotchange=${this.onHugButtonsSlotChange}
              ></slot>
              <slot
                class="integration-buttons-slot"
                name="integration-buttons"
                @slotchange=${this.onButtonsSlotChange}
              ></slot>
            </div>
          </div>
        </div>
        <div
          class=${r({"buttons-on-bar":this.buttonsOnBar,"right-content-container":!0})}
        >
          ${this.hasRightTrayLeading?e`<slot name="right-tray-leading"></slot>`:o}
          ${this.showAlertButton?e`<obc-icon-button
                  class=${r({"alert-button":!0,activated:this.alertButtonActivated})}
                  part="alert-button"
                  variant="integration"
                  aria-label=${n(`Alerts`)}
                  style=${this.alertButtonActivated?`anchor-name: --settings-menu-anchor;`:``}
                  @click=${()=>this.dispatchEvent(new CustomEvent(`alert-button-clicked`))}
                  ?activated=${this.alertButtonActivated}
                >
                  <obi-alerts></obi-alerts>
                </obc-icon-button>`:null}
          ${this.showNotificationButton?e`<obc-icon-button
                  class=${r({"notification-button":!0,activated:this.notificationButtonActivated})}
                  part="notification-button"
                  variant="integration"
                  aria-label=${n(`Notifications`)}
                  style=${this.notificationButtonActivated?`anchor-name: --settings-menu-anchor;`:``}
                  @click=${()=>this.dispatchEvent(new CustomEvent(`notification-button-clicked`))}
                  ?activated=${this.notificationButtonActivated}
                >
                  <obi-notification></obi-notification>
                </obc-icon-button>`:null}
          ${this.showScreenButton?e`<obc-icon-button
                  class=${r({"screen-button":!0,activated:this.screenButtonActivated})}
                  part="screen-button"
                  variant="integration"
                  aria-label=${n(`Screen`)}
                  style=${this.screenButtonActivated?`anchor-name: --settings-menu-anchor;`:``}
                  @click=${()=>this.dispatchEvent(new CustomEvent(`screen-button-clicked`))}
                  ?activated=${this.screenButtonActivated}
                >
                  <obi-screen-desk></obi-screen-desk>
                </obc-icon-button>`:null}
          ${this.showSystemButton?e`<obc-icon-button
                  class=${r({"system-button":!0,activated:this.systemButtonActivated})}
                  part="system-button"
                  variant="integration"
                  aria-label=${n(`System`)}
                  style=${this.systemButtonActivated?`anchor-name: --settings-menu-anchor;`:``}
                  @click=${()=>this.dispatchEvent(new CustomEvent(`system-button-clicked`))}
                  ?activated=${this.systemButtonActivated}
                >
                  <obi-configure></obi-configure>
                </obc-icon-button>`:null}
          ${this.showDimmingButton?e`<obc-icon-button
                  class=${r({"dimming-button":!0,activated:this.dimmingButtonActivated})}
                  part="dimming-button"
                  variant="integration"
                  aria-label=${n(`Dimming`)}
                  style=${this.dimmingButtonActivated?`anchor-name: --settings-menu-anchor;`:``}
                  @click=${()=>this.dispatchEvent(new CustomEvent(`dimming-button-clicked`))}
                  ?activated=${this.dimmingButtonActivated}
                >
                  <obi-palette-day-night-iec></obi-palette-day-night-iec>
                </obc-icon-button>`:null}
          ${this.showUserButton?e`<obc-icon-button
                  class=${r({"user-button":!0,activated:this.userButtonActivated})}
                  part="user-button"
                  variant="integration"
                  aria-label=${n(`User`)}
                  style=${this.userButtonActivated?`anchor-name: --settings-menu-anchor;`:``}
                  @click=${()=>this.dispatchEvent(new CustomEvent(`user-button-clicked`))}
                  ?activated=${this.userButtonActivated}
                >
                  <obi-user></obi-user>
                </obc-icon-button>`:null}
          ${this.showClock?e`<slot name="clock"></slot>`:null}
        </div>
      </nav>
    `}static{this.styles=c(p)}};l([a({type:Boolean})],m.prototype,`hideHomeButton`,void 0),l([a({type:Boolean})],m.prototype,`showClock`,void 0),l([a({type:Boolean})],m.prototype,`showLinkButton`,void 0),l([a({type:Boolean})],m.prototype,`linkButtonActivated`,void 0),l([a({type:Boolean})],m.prototype,`showUserButton`,void 0),l([a({type:Boolean})],m.prototype,`userButtonActivated`,void 0),l([a({type:Boolean})],m.prototype,`showDimmingButton`,void 0),l([a({type:Boolean})],m.prototype,`dimmingButtonActivated`,void 0),l([a({type:Boolean})],m.prototype,`showSystemButton`,void 0),l([a({type:Boolean})],m.prototype,`systemButtonActivated`,void 0),l([a({type:Boolean})],m.prototype,`showScreenButton`,void 0),l([a({type:Boolean})],m.prototype,`screenButtonActivated`,void 0),l([a({type:Boolean})],m.prototype,`showNotificationButton`,void 0),l([a({type:Boolean})],m.prototype,`notificationButtonActivated`,void 0),l([a({type:Boolean})],m.prototype,`showAlertButton`,void 0),l([a({type:Boolean})],m.prototype,`alertButtonActivated`,void 0),l([a({type:Boolean})],m.prototype,`showFleetButton`,void 0),l([a({type:Boolean})],m.prototype,`fleetButtonSelected`,void 0),l([a({type:Boolean})],m.prototype,`fleetButtonActivated`,void 0),l([a({type:String})],m.prototype,`fleetButtonLabel`,void 0),l([a({type:Boolean})],m.prototype,`hasRightTrayLeading`,void 0),l([t()],m.prototype,`buttonsOnBar`,void 0),m=l([s(`obc-integration-bar`)],m);export{m as ObcIntegrationBar};