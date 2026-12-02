import{$r as e,Tr as t,Xr as n,Yr as r,ii as i,ni as a,ri as o,ti as s}from"./index-BEPnIv44.js";var c=s`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: block;
  width: 200px;
}

:host([vertical]) {
  width: auto;
  height: 200px;
}

.bus {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  overflow: hidden;
  white-space: nowrap;
  border: 1px solid;
}

.bus.size-small {
    height: 16px;
    border-radius: 4px;

    font-family: var(--global-typography-font-family);

    font-size: var(--global-typography-instrument-label-font-size);

    line-height: var(--global-typography-instrument-label-line-height);

    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    font-weight: var(--global-typography-instrument-label-font-weight);
  }

.bus.size-medium {
    height: 24px;
    border-radius: 6px;

    font-family: var(--global-typography-font-family);

    font-weight: var(--global-typography-ui-button-font-weight);

    font-size: var(--global-typography-ui-button-font-size);

    line-height: var(--global-typography-ui-button-line-height);

    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }

.bus.vertical {
    writing-mode: vertical-rl;
    height: 100%;
  }

.bus.vertical.size-small {
      width: 16px;
    }

.bus.vertical.size-medium {
      width: 24px;
    }

.bus.variant-regular {
    background-color: var(--base-gray-500);
    border-color: var(--base-gray-600);
    color: var(--base-gray-050);
  }

.bus.variant-regular.tint {
      background-color: var(--base-gray-100);
      border-color: var(--base-gray-500);
      color: var(--base-gray-600);
    }

.bus.variant-enhanced {
    background-color: var(--base-blue-500);
    border-color: var(--base-blue-600);
    color: var(--element-active-inverted-color);
  }

.bus.variant-enhanced.tint {
      background-color: var(--base-blue-100);
      border-color: var(--base-blue-500);
      color: var(--base-blue-600);
    }

.bus.variant-medium {
    background-color: var(--base-teal-400);
    border-color: var(--base-teal-500);
    color: var(--base-teal-050);
  }

.bus.variant-medium.tint {
      background-color: var(--base-teal-100);
      border-color: var(--base-teal-500);
      color: var(--base-teal-600);
    }
`,l=function(e){return e.Small=`small`,e.Medium=`medium`,e}({}),u=function(e){return e.Regular=`regular`,e.Enhanced=`enhanced`,e.Medium=`medium`,e}({}),d=class extends n{constructor(...e){super(...e),this.label=``,this.size=`small`,this.variant=`regular`,this.tint=!1,this.vertical=!1}render(){return e`
      <div
        class=${t({bus:!0,[`size-${this.size}`]:!0,[`variant-${this.variant}`]:!0,tint:this.tint,vertical:this.vertical})}
      >
        ${this.label?e`<span class="label">${this.label}</span>`:null}
      </div>
    `}static{this.styles=a(c)}};o([r({type:String})],d.prototype,`label`,void 0),o([r({type:String})],d.prototype,`size`,void 0),o([r({type:String})],d.prototype,`variant`,void 0),o([r({type:Boolean})],d.prototype,`tint`,void 0),o([r({type:Boolean,reflect:!0})],d.prototype,`vertical`,void 0),d=o([i(`obc-bus`)],d);export{l as BusSize,u as BusVariant,d as ObcBus};