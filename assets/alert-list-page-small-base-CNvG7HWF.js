import{$r as e,Pr as t,Qn as n,Xr as r,Yr as i,Zr as a,ni as o,ri as s,ti as c}from"./index-h7jRc6dQ.js";import"./dropdown-button-BryyjjTf.js";var l=c`* {
  -webkit-tap-highlight-color: transparent;
}

.wrapper {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
}

.alert-list {
  min-height: 0;
  flex-grow: 1;
}

.action {
  display: flex;
  height: var(--app-components-tool-bar-touch-target-size);
  padding: 0px var(--app-components-alert-toolbar-margin-horizontal);
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0;
  flex-grow: 0;
  border-top: 1px solid var(--border-divider-color);
  background: var(--container-section-color);
  box-shadow: var(--shadow-flat);
}

.action .btn-group {
    display: flex;
  }
`,u=class extends r{constructor(...e){super(...e),this.hasShelved=!1,this.showTime=!1,this.timeFormatter=e=>e.toLocaleTimeString(void 0,{hour12:!1})}get modes(){return[]}get mode(){return``}selectMode(e){}get canAckAll(){return!1}get offersAckAll(){return!0}visibleAlerts(){return[]}renderList(){return a}dispatchAckClick(e){this.dispatchEvent(new CustomEvent(`ack-click`,{detail:{alert:e}}))}dispatchRowClick(e){this.dispatchEvent(new CustomEvent(`row-click`,{detail:{alert:e}}))}handleAckAllVisibleClick(){this.dispatchEvent(new CustomEvent(`ack-all-visible-click`,{detail:{alerts:this.visibleAlerts(),mode:this.mode}}))}onModeSelect(e){this.selectMode(e.detail.value)}render(){return e`
      <div class="wrapper">
        ${this.renderList()}
        <div class="action">
          <div class="btn-group">
            <obc-dropdown-button
              .value=${this.mode}
              @change=${this.onModeSelect}
              .options=${this.modes}
            >
            </obc-dropdown-button>
          </div>

          <div class="btn-group">
            <obc-icon-button
              variant="normal"
              @click=${()=>this.dispatchEvent(new CustomEvent(`silence-click`))}
              aria-label=${t(`Silence`)}
            >
              <obi-silence-iec></obi-silence-iec>
            </obc-icon-button>
            ${this.offersAckAll?e`<obc-button
                    .variant=${n.raised}
                    .disabled=${!this.canAckAll}
                    fullWidth
                    class="btn"
                    data-testid="ack-all-visible-button"
                    @click=${()=>this.handleAckAllVisibleClick()}
                  >
                    ${t(`ACK visible`)}
                  </obc-button>`:a}
          </div>
        </div>
      </div>
    `}static{this.styles=o(l)}};s([i({type:Boolean})],u.prototype,`hasShelved`,void 0),s([i({type:Boolean})],u.prototype,`showTime`,void 0),s([i({attribute:!1})],u.prototype,`timeFormatter`,void 0);export{u as ObcAlertListPageSmallBase};