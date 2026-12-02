import{$r as e,Xr as t,Yr as n,Zr as r,ii as i,lr as a,ni as o,ri as s,ti as c}from"./index-BM83JqvP.js";import"./icon-com-mic-muted-google-DQnXqf9Z.js";import"./icon-com-microphone-Du5I8A5i.js";import"./icon-configure-B_Lhlkgx.js";import"./icon-sensor-gps-bad-BNw9c8A2.js";import"./icon-sensor-gps-full-DPCb0GLF.js";import"./icon-sensor-gps-low-DyupNdBt.js";import"./icon-sensor-gps-medium-kJTixKTV.js";import"./icon-sound-low-CV1LG05S.js";import"./icon-sound-muted-Ce-jq6iJ.js";import"./icon-sound-no-C27L_Xxq.js";import"./icon-sound-CHP4ZNND.js";import"./icon-wifi2-google-DhqVTwr6.js";import"./icon-wifi2-off-google-UZOZaFGr.js";import"./battery-icon-BlmlgZNY.js";var l=c`* {
  -webkit-tap-highlight-color: transparent;
}

.expanded-visually-hidden {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  font: inherit;
  color: inherit;
  outline: none;
  cursor: pointer;
  width: auto;
  height: auto;
  text-decoration: none;
  display: block;
  box-sizing: border-box;
  box-shadow: none;
  text-shadow: none;
  overflow: visible;
  transform: none;
  transition: none;
}

.expanded-visually-hidden:focus {
    outline: none;
  }

.expanded-visually-hidden::-moz-focus-inner {
    border: 0;
    padding: 0;
  }

.expanded-visually-hidden {
  cursor: pointer;
}

.expanded-visually-hidden:focus {
  outline: none;
}

.expanded-visually-hidden .expanded-icon-container {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.expanded-visually-hidden.activated .expanded-icon-container {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.expanded-visually-hidden:hover .expanded-icon-container {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.expanded-visually-hidden:active .expanded-icon-container {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.expanded-visually-hidden:focus-visible .expanded-icon-container {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.expanded-visually-hidden:disabled .expanded-icon-container {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.expanded-visually-hidden.disabled .expanded-icon-container {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.expanded-visually-hidden:disabled {
  cursor: not-allowed;
}

.expanded-visually-hidden.disabled {
  cursor: not-allowed;
}

.expanded-visually-hidden {
  display: inline-flex;
  height: var(--app-components-system-button-touch-target-size);
  padding: 0px var(--app-components-system-menu-padding-horizontal);
  align-items: center;
  flex-shrink: 0;
}

.expanded-visually-hidden .expanded-inner-wrapper {
    display: flex;
    position: relative;
    height: var(--app-components-system-button-visual-target);
    padding: 0px var(--app-components-system-menu-padding-horizontal);
    align-items: center;
  }

.expanded-visually-hidden .expanded-inner-wrapper::before {
    box-sizing: border-box;
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    margin-top: auto;
    margin-bottom: auto;
    display: block;
    height: 16px;
    width: 1px;
    border-radius: 1px;
    background: var(--border-divider-color);
  }

.expanded-visually-hidden .expanded-inner-wrapper::after {
    box-sizing: border-box;
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    right: 0;
    margin-top: auto;
    margin-bottom: auto;
    display: block;
    height: 16px;
    width: 1px;
    border-radius: 1px;
    background: var(--border-divider-color);
  }

.expanded-visually-hidden .expanded-icon-container {
    display: flex;
    padding: 0px var(--app-components-system-button-padding);
    align-items: center;
    gap: var(--app-components-system-button-icon-spacing);
    align-self: stretch;
    border-radius: var(--app-components-system-button-border-radius);
    border: 1px solid var(--flat-enabled-border-color);
    background: var(--flat-enabled-background-color);
    color: var(--on-flat-neutral-color);
  }

.system-button--actions {
  display: flex;
  gap: 0;
}

.multiple-icons {
  display: flex;
}

/* apply custom styling to the button component when using more then one icon in the icon slot */
.system-button--actions obc-button:last-child::part(leading) {
  min-width: fit-content;
}

.system-button--actions obc-button:last-child .multiple-icons {
  padding: 0px var(--ui-components-button-padding-horizontal);
  gap: var(--app-components-system-button-icon-spacing);
}

.system-button--actions obc-button:last-child .multiple-icons > * {
  width: var(--ui-components-button-icon-size);
  height: var(--ui-components-button-icon-size);
  flex-shrink: 0;
}

.system-button--actions obc-button:last-child::part(visible-wrapper) {
  display: grid !important;
  grid-template-columns: 1fr;
  grid-template-rows: 1fr;
}

/* Remove borders between segments */
.system-button--actions obc-button + obc-button::part(visible-wrapper) {
  border-left: none !important;
}

.icon {
  width: var(--ui-components-button-icon-size);
  height: var(--ui-components-button-icon-size);
  flex-shrink: 0;
}
`,u=function(e){return e.condensed=`condensed`,e.expanded=`expanded`,e.actions=`actions`,e}({}),d=function(e){return e.microphone=`microphone`,e.volume=`volume`,e.systemIcons=`system-icons`,e}({}),f=class extends t{constructor(...e){super(...e),this.variant=`condensed`,this.disabled=!1,this.systemState={wifi:{connected:!0,strength:3},audio:{muted:!1,volume:65},microphone:{muted:!1,sensitivity:80},battery:{level:78,charging:!1},gps:{connected:!1,quality:`medium`}},this.menuOpen=!1,this.activePanel=null,this._handleMicrophoneActionClick=()=>{this.activePanel=`microphone`,this.menuOpen=!0,this.dispatchEvent(new CustomEvent(`microphone-panel-open`))},this._handleVolumeActionClick=()=>{this.activePanel=`volume`,this.menuOpen=!0,this.dispatchEvent(new CustomEvent(`volume-panel-open`))},this._handleSystemIconsActionClick=()=>{this.activePanel=`system-icons`,this.menuOpen=!0,this.dispatchEvent(new CustomEvent(`system-icons-panel-open`))}}_handleExpandedTypeClick(){this.menuOpen=!this.menuOpen,this.dispatchEvent(new CustomEvent(`menu-toggle`,{detail:{open:this.menuOpen}}))}updateSystemState(e){this.systemState={...this.systemState,...e},this.dispatchEvent(new CustomEvent(`system-state-change`,{detail:{state:this.systemState}}))}closeMenu(){this.menuOpen=!1,this.activePanel=null}_renderActionsButtons(){let t=[],n=0;this.systemState.microphone!==void 0&&n++,this.systemState.audio!==void 0&&n++,n++;let r=0;if(this.systemState.microphone!==void 0){let i=n===1?`single`:r===0?`start`:r===n-1?`end`:`middle`;t.push(e`
        <obc-button
          .variant=${a.normal}
          .segmentPosition=${i}
          .showLeadingIcon=${!0}
          @click=${this._handleMicrophoneActionClick}
          .disabled=${this.disabled}
        >
          <span slot="leading-icon">${this._renderMicrophoneIcon()}</span>
          ${this.systemState.microphone.muted?`Off`:`On`}
        </obc-button>
      `),r++}if(this.systemState.audio!==void 0){let i=n===1?`single`:r===0?`start`:r===n-1?`end`:`middle`;t.push(e`
        <obc-button
          .variant=${a.normal}
          .segmentPosition=${i}
          .showLeadingIcon=${!0}
          @click=${this._handleVolumeActionClick}
          .disabled=${this.disabled}
        >
          <span slot="leading-icon">${this._renderVolumeIcon()}</span>
          ${this.systemState.audio.volume}
        </obc-button>
      `),r++}let i=n===1?`single`:r===0?`start`:`end`;return t.push(e`
      <obc-button
        .variant=${a.normal}
        .segmentPosition=${i}
        .showLeadingIcon=${!0}
        @click=${this._handleSystemIconsActionClick}
        .disabled=${this.disabled}
      >
        <span slot="leading-icon" class="multiple-icons">
          ${this._renderWifiIcon()} ${this._renderGpsIcon()}
          ${this._renderBatteryIcon()}
        </span>
      </obc-button>
    `),t}_renderMicrophoneIcon(){return this.systemState.microphone===void 0?r:this.systemState.microphone.muted?e`<obi-com-mic-muted-google></obi-com-mic-muted-google>`:e`<obi-com-microphone></obi-com-microphone>`}_renderVolumeIcon(){if(this.systemState.audio===void 0)return r;let t=this.systemState.audio.volume;return this.systemState.audio.muted?e`<obi-sound-muted></obi-sound-muted>`:t===0?e`<obi-sound-no></obi-sound-no>`:t<=50?e`<obi-sound-low></obi-sound-low>`:e`<obi-sound></obi-sound>`}_renderWifiIcon(){if(this.systemState.wifi===void 0)return r;if(!this.systemState.wifi.connected)return e`<obi-wifi2-off-google></obi-wifi2-off-google>`;switch(this.systemState.wifi.strength){case 0:return e`<obi-wifi2-google></obi-wifi2-google>`;case 1:return e`<obi-wifi2-google></obi-wifi2-google>`;case 2:return e`<obi-wifi2-google></obi-wifi2-google>`;case 3:return e`<obi-wifi2-google></obi-wifi2-google>`;case 4:return e`<obi-wifi2-google></obi-wifi2-google>`;default:return e`<obi-wifi2-google></obi-wifi2-google>`}}_renderGpsIcon(){if(this.systemState.gps===void 0)return r;if(!this.systemState.gps.connected)return e`<obi-sensor-gps-bad></obi-sensor-gps-bad>`;switch(this.systemState.gps.quality){case`bad`:return e`<obi-sensor-gps-bad></obi-sensor-gps-bad>`;case`low`:return e`<obi-sensor-gps-low></obi-sensor-gps-low>`;case`medium`:return e`<obi-sensor-gps-medium></obi-sensor-gps-medium>`;case`full`:return e`<obi-sensor-gps-full></obi-sensor-gps-full>`;default:return e`<obi-sensor-gps-medium></obi-sensor-gps-medium>`}}_renderBatteryIcon(){if(this.systemState.battery===void 0)return r;let t=this.systemState.battery.level,n=this.systemState.battery.charging,i=this.systemState.battery.poweredNotCharging??!1,a=this.systemState.battery.notification??!1;return e`<obc-battery-icon
      class="icon"
      .level=${t}
      .charging=${n}
      .poweredNotCharging=${i}
      .notification=${a}
      horizontal
    ></obc-battery-icon>`}render(){switch(this.variant){case`condensed`:return e`
          <obc-icon-button
            variant=${a.flat}
            .disabled=${this.disabled}
          >
            <obi-configure></obi-configure>
          </obc-icon-button>
        `;case`expanded`:return e` <button
          class="expanded-visually-hidden"
          @click=${this._handleExpandedTypeClick}
          .disabled=${this.disabled}
        >
          <div class="expanded-inner-wrapper">
            <div class="expanded-icon-container">
              ${this._renderMicrophoneIcon()} ${this._renderVolumeIcon()}
              ${this._renderWifiIcon()} ${this._renderGpsIcon()}
              ${this._renderBatteryIcon()}
            </div>
          </div>
        </button>`;case`actions`:return e`
          <div class="system-button--actions">
            ${this._renderActionsButtons()}
          </div>
        `;default:return e`
          <obc-icon-button variant=${a.normal}>
            <obi-configure></obi-configure>
          </obc-icon-button>
        `}}static{this.styles=o(l)}};s([n({type:String})],f.prototype,`variant`,void 0),s([n({type:Boolean})],f.prototype,`disabled`,void 0),s([n({type:Object})],f.prototype,`systemState`,void 0),s([n({type:Boolean})],f.prototype,`menuOpen`,void 0),s([n({type:String})],f.prototype,`activePanel`,void 0),f=s([i(`obc-system-button`)],f);export{d as ActivePanel,f as ObcSystemButton,u as SystemButtonVariant};