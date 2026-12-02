import{$r as e,Tr as t,Xr as n,Yr as r,ii as i,ni as a,ri as o,ti as s}from"./index-CmsU_36H.js";var c=s`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

.wrapper {
  display: flex;
  align-items: center;
  width: fit-content;
  gap: 4px;
  flex: 1 0 0;
  height: 48px;
  padding: 8px;
}

.indicator-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
}

.indicator {
  width: 16px;
  height: 8px;
  flex-shrink: 0;
  border-radius: 2px;
  border-width: 1px;
  border-style: solid;
}

.state-active .indicator {
    border-color: var(--base-blue-600);
    background-color: var(--base-blue-500);
  }

.state-inactive .indicator {
    border-color: var(--element-inactive-color);
    background-color: var(--element-disabled-color);
  }

.state-caution .indicator {
    border-color: var(--alert-caution-outline-color);
    background-color: var(--alert-caution-color);
  }

.state-warning .indicator {
    border-color: var(--alert-warning-outline-color);
    background-color: var(--alert-warning-color);
  }

.state-alarm .indicator {
    border-color: var(--alert-alarm-outline-color);
    background-color: var(--alert-alarm-color);
  }

.state-running .indicator {
    border-color: var(--alert-running-outline-color);
    background-color: var(--alert-running-color);
  }

.label {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-button-font-weight);
  font-size: var(--global-typography-ui-button-font-size);
  line-height: var(--global-typography-ui-button-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-active-color);
}

.state-inactive .label {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-neutral-color);
}
`,l=function(e){return e.active=`active`,e.inactive=`inactive`,e.caution=`caution`,e.warning=`warning`,e.alarm=`alarm`,e.running=`running`,e}({}),u=class extends n{constructor(...e){super(...e),this.status=`active`}render(){return e`
      <div
        class=${t({wrapper:!0,[`state-`+this.status]:!0})}
      >
        <div class="indicator-container">
          <div class="indicator"></div>
        </div>
        <div class="label">
          <slot></slot>
        </div>
      </div>
    `}static{this.styles=a(c)}};o([r({type:String})],u.prototype,`status`,void 0),u=o([i(`obc-status-indicator`)],u);export{u as ObcStatusIndicator,l as StatusIndicatorStatus};