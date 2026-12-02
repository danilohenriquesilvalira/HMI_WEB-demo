import{$r as e,Pr as t,Tr as n,Xr as r,Yr as i,ii as a,ni as o,ri as s,ti as c}from"./index-h7jRc6dQ.js";var l=c`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

.wrapper {
  padding: 0;
  margin: 0;
  border: none;
  background: none;
  appearance: none;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  border-radius: 6px;
}

.wrapper {
  border-color: var(--integration-normal-enabled-border-color);
  background-color: var(--integration-normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--integration-normal-enabled-border-color);
  --base-background-color: var(--integration-normal-enabled-background-color);
}

.wrapper:focus {
  outline: none;
}

.wrapper.activated {
  border-color: var(--integration-normal-activated-border-color);
  background-color: var(--integration-normal-activated-background-color);
  --base-border-color: var(--integration-normal-activated-border-color);
  --base-background-color: var(--integration-normal-activated-background-color);
}

@media (hover:hover) {

.wrapper:hover {
    border-color: color-mix(in srgb, var(--integration-normal-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--integration-normal-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper:active {
  border-color: var(--integration-normal-pressed-border-color);
  background-color: var(--integration-normal-pressed-background-color);
}

.wrapper:focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper:disabled {
  border-color: var(--integration-normal-disabled-border-color);
  background-color: var(--integration-normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-normal-disabled-color) !important;
}

.wrapper.disabled {
  border-color: var(--integration-normal-disabled-border-color);
  background-color: var(--integration-normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-normal-disabled-color) !important;
}

.wrapper.selected {
  border-color: var(--integration-selected-enabled-border-color);
  background-color: var(--integration-selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--integration-selected-enabled-border-color);
  --base-background-color: var(--integration-selected-enabled-background-color);
}

.wrapper.selected:focus {
  outline: none;
}

.wrapper.selected.activated {
  border-color: var(--integration-selected-activated-border-color);
  background-color: var(--integration-selected-activated-background-color);
  --base-border-color: var(--integration-selected-activated-border-color);
  --base-background-color: var(--integration-selected-activated-background-color);
}

@media (hover:hover) {

.wrapper.selected:hover {
    border-color: color-mix(in srgb, var(--integration-selected-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--integration-selected-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.selected:active {
  border-color: var(--integration-selected-pressed-border-color);
  background-color: var(--integration-selected-pressed-background-color);
}

.wrapper.selected:focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.selected:disabled {
  border-color: var(--integration-selected-disabled-border-color);
  background-color: var(--integration-selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-selected-disabled-color) !important;
}

.wrapper.selected.disabled {
  border-color: var(--integration-selected-disabled-border-color);
  background-color: var(--integration-selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-selected-disabled-color) !important;
}

.wrapper .header {
    display: flex;
    flex-direction: column;
    padding: 8px
      calc(
        4px +
          var(
            --app-components-integration-system-navigation-item-horizontal-padding-horizontal
          )
      )
      0
      calc(
        4px +
          var(
            --app-components-integration-system-navigation-item-horizontal-padding-horizontal
          )
      );
    align-items: flex-start;
    gap: 4px;
    color: var(--integration-on-normal-neutral-color);
  }

:is(.wrapper .header) .fleet-name {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-button-font-weight);
      font-size: var(--global-typography-ui-button-font-size);
      line-height: var(--global-typography-ui-button-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

:is(.wrapper .header) .status {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-label-font-weight);
      font-size: var(--global-typography-ui-label-font-size);
      line-height: var(--global-typography-ui-label-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

.selected :is(.wrapper .header) {
      color: var(--integration-on-selected-neutral-color);
    }

:is(.selected :is(.wrapper .header)) .fleet-name {
        color: var(--integration-on-selected-active-color);
      }

.wrapper .content {
    display: flex;
    margin: 8px;
    flex-direction: column;
    align-items: flex-start;
    align-self: stretch;
    border-radius: 8px;
    border: 1px solid var(--integration-border-outline);
    background: var(--integration-container-section-color);
  }

.selected :is(.wrapper .content) {
      border-color: var(--border-outline-color);
      background: var(--container-background-color);
    }

:is(.wrapper .content) .readouts {
      display: flex;
      width: 100%;
      border-bottom: 1px solid var(--integration-border-outline);
    }

:is(:is(.wrapper .content) .readouts) .readout {
        display: grid;
        grid-template-columns: auto auto;
        grid-template-rows: auto auto;
        grid-template-areas: "value unit" "label label";
        padding: 8px 16px;
        column-gap: 2px;
        flex-grow: 1;
        flex-basis: 0;

        color: var(--integration-on-normal-neutral-color);
      }

:is(:is(:is(.wrapper .content) .readouts) .readout):not(:first-child) {
          border-left: 1px solid var(--integration-border-outline);
        }

:is(:is(:is(.wrapper .content) .readouts) .readout) .readout-value {
          grid-area: value;
          font-family: var(--global-typography-font-family);
          font-weight: var(
    --global-typography-instrument-value-regular-font-weight-active
  );
          font-size: var(--global-typography-instrument-value-regular-font-size);
          line-height: var(--global-typography-instrument-value-regular-line-height);
          font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
          color: var(--integration-on-normal-active-color);
          text-align: right;
        }

:is(:is(:is(.wrapper .content) .readouts) .readout) .readout-unit {
          grid-area: unit;
          text-align: left;
          font-family: var(--font-family-main);
          font-weight: var(--automation-components-typography-unit-regular-font-weight);
          font-size: var(--automation-components-typography-unit-regular-font-size);
          font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
        }

:is(:is(:is(.wrapper .content) .readouts) .readout) .readout-label {
          grid-area: label;
          font-family: var(--global-typography-font-family);
          font-weight: var(--global-typography-ui-label-font-weight);
          font-size: var(--global-typography-ui-label-font-size);
          line-height: var(--global-typography-ui-label-line-height);
          font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
          text-align: center;
        }

.selected :is(:is(.wrapper .content) .readouts) {
        border-bottom-color: var(--border-outline-color);
      }

:is(.selected :is(:is(.wrapper .content) .readouts)) .readout-value {
          color: var(--integration-on-selected-active-color);
        }

:is(.selected :is(:is(.wrapper .content) .readouts)) .readout-unit {
          color: var(--integration-on-selected-neutral-color);
        }

:is(.selected :is(:is(.wrapper .content) .readouts)) .readout-label {
          color: var(--integration-on-selected-neutral-color);
        }

:is(.wrapper .content) .alerts {
      display: flex;
      height: 40px;
      padding: 8px;
      align-items: center;
      gap: 8px;
      align-self: stretch;
    }

:is(:is(.wrapper .content) .alerts):not(.show-alerts) {
        display: none;
      }

:is(:is(.wrapper .content) .alerts) .alert-icon {
        width: 24px;
        height: 24px;
        color: var(--integration-on-indent-neutral-color);
      }

:is(:is(.wrapper .content) .alerts) .alert-topic {
        font-family: var(--global-typography-font-family);
        font-weight: var(--global-typography-ui-body-font-weight);
        font-size: var(--global-typography-ui-body-font-size);
        line-height: var(--global-typography-ui-body-line-height);
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
        text-align: left;
        color: var(--integration-element-inactive-color);
        flex-grow: 1;
      }

.no-alert:is(:is(.wrapper .content) .alerts) .alert-counts {
        font-family: var(--global-typography-font-family);
        font-weight: var(--global-typography-ui-label-font-weight);
        font-size: var(--global-typography-ui-label-font-size);
        line-height: var(--global-typography-ui-label-line-height);
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
        color: var(--integration-element-inactive-color);
        padding: 0 8px;
      }

.has-alert:is(:is(.wrapper .content) .alerts) .alert-icon {
          color: var(--integration-on-indent-active-color);
        }

.has-alert:is(:is(.wrapper .content) .alerts) .alert-topic {
          font-family: var(--global-typography-font-family);
          font-weight: var(--global-typography-ui-body-active-font-weight);
          font-size: var(--global-typography-ui-body-active-font-size);
          line-height: var(--global-typography-ui-body-active-line-height);
          font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
          color: var(--integration-element-active-color);
        }

:is(.selected :is(:is(.wrapper .content) .alerts)) .alert-icon {
          color: var(--integration-on-selected-neutral-color);
        }

:is(.selected :is(:is(.wrapper .content) .alerts)) .alert-topic {
          color: var(--integration-on-selected-neutral-color);
        }

:is(.selected :is(:is(.wrapper .content) .alerts)) .alert-counts {
          color: var(--element-inactive-color);
        }

.wrapper.selected .readouts .readout:not(:first-child) {
  border-left-color: var(--border-outline-color);
}
`,u=class extends r{constructor(...e){super(...e),this.selected=!1,this.fleetName=``,this.status=``,this.readouts=[],this.alertTopic=``,this.alerts={alarm:0,warning:0,caution:0},this.showAlerts=!1}render(){let r=this.alerts.alarm>0||this.alerts.warning>0||this.alerts.caution>0;return e`
      <button class="wrapper ${this.selected?`selected`:``}">
        <div class="header">
          <div class="fleet-name">${this.fleetName}</div>
          <div class="status">${this.status}</div>
        </div>
        <div class="content">
          <div class="readouts">
            ${this.readouts.map(t=>e`<div class="readout">
                  <div class="readout-label">${t.label}</div>
                  <div class="readout-value">${t.value}</div>
                  <div class="readout-unit">${t.unit}</div>
                </div>`)}
          </div>
          <div
            class=${n({alerts:!0,"has-alert":r,"no-alert":!r,"show-alerts":this.showAlerts})}
          >
            <div class="alert-icon ">
              <slot name="alert-topic-icon"></slot>
            </div>
            <div class="alert-topic">${this.alertTopic}</div>
            <div class="alert-counts">
              ${r?this.renderAlertCount():t(`No alerts`)}
            </div>
          </div>
        </div>
      </button>
    `}renderAlertCount(){let{alarm:t,warning:n,caution:r}=this.alerts,i=[];return t>0&&i.push(e`<obc-badge
          type="alarm"
          .number="${t}"
          size="large"
        ></obc-badge>`),n>0&&i.push(e`<obc-badge
          type="warning"
          .number="${n}"
          size="large"
        ></obc-badge>`),r>0&&i.push(e`<obc-badge
          type="caution"
          .number="${r}"
          size="large"
        ></obc-badge>`),i}static{this.styles=o(l)}};s([i({type:Boolean})],u.prototype,`selected`,void 0),s([i({type:String})],u.prototype,`fleetName`,void 0),s([i({type:String})],u.prototype,`status`,void 0),s([i({type:Array,attribute:!1})],u.prototype,`readouts`,void 0),s([i({type:String})],u.prototype,`alertTopic`,void 0),s([i({type:Object,attribute:!1})],u.prototype,`alerts`,void 0),s([i({type:Boolean})],u.prototype,`showAlerts`,void 0),u=s([a(`obc-integration-fleet-button`)],u);export{u as ObcIntegrationFleetButton};